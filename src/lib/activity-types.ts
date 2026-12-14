import type { github, leetcode } from "./providers.js";
export type Git = Omit<
  Awaited<ReturnType<typeof github>>,
  "weeks" | "recent"
> & {
  weeks?: number[][];
  recent: { name: string; pushed: string; stars: number }[];
};
export type LC = Awaited<ReturnType<typeof leetcode>>;
export type Snapshot<T> = {
  data?: T;
  synced?: number;
  stale?: boolean;
  retryAt?: number;
};
