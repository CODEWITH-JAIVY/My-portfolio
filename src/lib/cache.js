import { storage } from "./storage.js";
import { ProviderError } from "./providers.js";
export function cached(key, load, dir = process.env.CACHE_DIR || ".cache") {
  const store = storage(key, dir);
  let state, flight;
  async function update(force) {
    const fresh = (s) =>
      s &&
      (s.retryAt > Date.now() ||
        (!s.stale &&
          s.synced &&
          Date.now() - s.synced < (force ? 60000 : 300000)));
    if (fresh(state)) return state;
    const id = crypto.randomUUID();
    try {
      state = (await store.read()) || state;
      if (fresh(state)) return state;
      if (!(await store.acquire(id))) {
        for (let attempt = 0; attempt < 4; attempt++) {
          await new Promise((resolve) => setTimeout(resolve, 750));
          state = (await store.read()) || state;
          if (fresh(state)) return state;
        }
        return { ...state, stale: true };
      }
    } catch {
      return { ...state, stale: true };
    }
    try {
      const data = await load();
      state = { data, synced: Date.now() };
    } catch (e) {
      state = {
        ...state,
        stale: true,
        retryAt: Date.now() + (e instanceof ProviderError ? e.delay : 60000),
      };
    }
    try {
      await store.save(state, id);
    } catch {
      console.warn("Activity snapshot could not be persisted");
    }
    return state;
  }
  return (force = false) =>
    (flight ??= update(force).finally(() => {
      flight = undefined;
    }));
}
export function endpoint(key, load) {
  const read = cached(key, load);
  return async (req) => {
    const force = new URL(req.url).searchParams.has("refresh");
    const result = await read(force);
    const wait = Math.ceil(((result.retryAt || 0) - Date.now()) / 1000);
    return Response.json(result, {
      status: result.data ? 200 : 503,
      headers: {
        "Cache-Control": "no-store",
        ...(wait > 0 ? { "Retry-After": String(wait) } : {}),
      },
    });
  };
}
