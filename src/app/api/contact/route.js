import { shared, redis } from "../../../lib/storage.js";
import { createHash } from "node:crypto";
const recent = new Map();
export async function POST(req) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return new Response(null, { status: 404 });
  const reject = (status) => new Response(null, { status });
  if (
    req.headers.get("origin") !== new URL(req.url).origin ||
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length") || Infinity) > 12000
  )
    return reject(403);
  const body = await req.json().catch(() => null);
  if (
    !body ||
    body.website ||
    typeof body.email !== "string" ||
    typeof body.message !== "string" ||
    !/^\S+@\S+\.\S+$/.test(body.email) ||
    body.email.length > 254 ||
    body.message.trim().length < 10 ||
    body.message.length > 2000
  )
    return reject(400);
  const ip = req.headers.get("x-real-ip") || "shared";
  for (const [key, time] of recent)
    if (Date.now() - time > 60000) recent.delete(key);
  if (recent.has(ip)) return reject(429);
  if (shared)
    try {
      const key =
        "portfolio:contact:" + createHash("sha256").update(ip).digest("hex");
      if (!(await redis("SET", key, 1, "EX", 60, "NX"))) return reject(429);
    } catch {
      return reject(503);
    }
  recent.set(ip, Date.now());
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: body.email, message: body.message }),
      signal: AbortSignal.timeout(8000),
    });
    return reject(res.ok ? 204 : 502);
  } catch {
    return reject(502);
  }
}
