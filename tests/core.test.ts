import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { race } from "../src/lib/race.ts";
import { cached } from "../src/lib/cache.js";
import {
  github,
  leetcode,
  ProviderError,
  handle,
} from "../src/lib/providers.js";
import { POST } from "../src/app/api/contact/route.js";
const original = global.fetch;
afterEach(() => {
  global.fetch = original;
});
test("protected transaction has a single winner", () => {
  for (let step = 0; step < 5; step++)
    assert.ok(race(true, step).filter((s) => s === "Booked").length <= 1);
  assert.deepEqual(race(true, 4), ["Booked", "Seat unavailable"]);
  assert.deepEqual(race(false, 4), ["Booked", "Booked"]);
});
test("GitHub paginates, omits forks and sums received stars", async () => {
  const row = {
    name: "sample",
    fork: false,
    private: false,
    owner: { login: handle },
    pushed_at: "2026-03-15",
    stargazers_count: 4,
  };
  global.fetch = async (url) =>
    Response.json(
      String(url).includes("/repos?")
        ? String(url).includes("&page=2")
          ? [{ ...row, name: "last" }]
          : [
              row,
              ...Array.from({ length: 99 }, (_, i) => ({
                ...row,
                name: "fork" + i,
                fork: true,
              })),
            ]
        : {
            login: handle,
            followers: 5,
            public_repos: 101,
            avatar_url: "https://avatars.githubusercontent.com/u/1",
          },
    );
  const data = await github();
  assert.equal(data.stars, 8);
  assert.equal(data.recent.length, 2);
});
test("LeetCode uses counts and rejects missing fields, wrong usernames and GraphQL errors", async () => {
  const user = {
    username: "codewithjaivy",
    submitStatsGlobal: {
      acSubmissionNum: ["All", "Easy", "Medium", "Hard"].map(
        (difficulty, i) => ({
          difficulty,
          count: [6, 3, 2, 1][i],
          submissions: 99,
        }),
      ),
    },
  };
  global.fetch = async () => Response.json({ data: { matchedUser: user } });
  assert.equal((await leetcode()).total, 6);
  for (const body of [
    { data: { matchedUser: { ...user, username: "someone" } } },
    { data: { matchedUser: { username: user.username } } },
    { errors: [{}], data: { matchedUser: user } },
  ]) {
    global.fetch = async () => Response.json(body);
    await assert.rejects(leetcode);
  }
});
test("unavailable provider and retry-after", async () => {
  global.fetch = async () =>
    new Response("", { status: 429, headers: { "Retry-After": "120" } });
  await assert.rejects(github, (e: ProviderError) => e.delay === 120000);
  global.fetch = async () => {
    throw Error("offline");
  };
  const read = cached("test", leetcode, await mkdtemp(join(tmpdir(), "sk-")));
  assert.equal((await read()).data, undefined);
});
test("deduplicate, throttle manual refresh, persist and retain stale timestamp", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1000000 });
  const dir = await mkdtemp(join(tmpdir(), "sk-"));
  let calls = 0;
  const loader = async () => {
    if (++calls > 1) throw new ProviderError(120000);
    return { ok: true };
  };
  const read = cached("a", loader, dir);
  const [first] = await Promise.all([read(), read(), read()]);
  await read(true);
  assert.equal(calls, 1);
  t.mock.timers.tick(301000);
  const next = cached("a", loader, dir);
  const stale = await next();
  assert.equal(stale.stale, true);
  assert.equal(stale.synced, first.synced);
  assert.deepEqual(stale.data, first.data);
  await next(true);
  assert.equal(calls, 2);
});
test("contact disabled, honeypot, invalid email, delivery and throttle", async () => {
  const make = (email = "a@example.org", website = "") =>
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        origin: "http://localhost",
        "content-type": "application/json",
        "content-length": "90",
      },
      body: JSON.stringify({ email, website, message: "An engineering role" }),
    });
  delete process.env.CONTACT_WEBHOOK_URL;
  assert.equal((await POST(make())).status, 404);
  process.env.CONTACT_WEBHOOK_URL = "https://example.org";
  global.fetch = async () => new Response();
  assert.equal((await POST(make("bad"))).status, 400);
  assert.equal((await POST(make(undefined, "bot"))).status, 400);
  assert.equal((await POST(make())).status, 204);
  assert.equal((await POST(make())).status, 429);
  delete process.env.CONTACT_WEBHOOK_URL;
});
