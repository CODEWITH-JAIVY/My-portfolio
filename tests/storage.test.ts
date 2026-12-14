import { test } from "node:test";
import assert from "node:assert/strict";
test("serverless instances share a persisted snapshot and a refresh lease", async () => {
  process.env.UPSTASH_REDIS_REST_URL = "https://storage.example.org";
  process.env.UPSTASH_REDIS_REST_TOKEN = "test-only";
  const original = global.fetch;
  const store = new Map<string, string>();
  global.fetch = async (_url, options) => {
    const [cmd, key, value, ...args] = JSON.parse(String(options?.body));
    let result;
    if (cmd === "GET") result = store.get(key) ?? null;
    else if (cmd === "SET") {
      result = store.has(key) ? null : "OK";
      if (result) store.set(key, value);
    } else if (cmd === "EVAL") {
      const [dataKey, leaseKey, id, body] = args;
      assert.equal(store.get(leaseKey), id);
      store.set(dataKey, body);
      store.delete(leaseKey);
      result = 1;
    } else throw Error();
    return Response.json({ result });
  };
  try {
    const { cached } = await import("../src/lib/cache.js");
    let calls = 0;
    const loader = async () => ({ value: ++calls });
    const first = await cached("github", loader)();
    const second = await cached("github", loader)();
    assert.deepEqual(first, second);
    assert.equal(calls, 1);
    assert.ok(first.synced);
    assert.equal(store.size, 1);
  } finally {
    global.fetch = original;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  }
});
