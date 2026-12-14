import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
export const shared = Boolean(url && token);
export async function redis(...command) {
  const response = await fetch(url, {
    method: "POST",
    cache: "no-store",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) throw Error("Storage unavailable");
  const body = await response.json();
  if (body.error || !("result" in body)) throw Error("Storage command failed");
  return body.result;
}
export function storage(name, dir) {
  const key = "portfolio:v1:" + name,
    file = join(dir, name + ".json");
  return {
    async read() {
      if (shared) return JSON.parse(await redis("GET", key));
      if (process.env.VERCEL) return null;
      try {
        return JSON.parse(await readFile(file, "utf8"));
      } catch {
        return null;
      }
    },
    async acquire(id) {
      return (
        !shared ||
        (await redis("SET", key + ":lock", id, "EX", 50, "NX")) === "OK"
      );
    },
    async save(data, id) {
      if (shared) {
        const script =
          "if redis.call('GET',KEYS[2])==ARGV[1] then redis.call('SET',KEYS[1],ARGV[2]) redis.call('DEL',KEYS[2]) return 1 end return 0";
        await redis(
          "EVAL",
          script,
          2,
          key,
          key + ":lock",
          id,
          JSON.stringify(data),
        );
      } else if (!process.env.VERCEL) {
        await mkdir(dir, { recursive: true });
        const tmp = file + id;
        await writeFile(tmp, JSON.stringify(data));
        await rename(tmp, file);
      }
    },
  };
}
