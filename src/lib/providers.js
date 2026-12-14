import { person } from "../data/portfolio.ts";
export const handle = person.github.split("/").pop();
const username = person.leetcode.split("/").at(-2);
export class ProviderError extends Error {
  delay;
  constructor(delay = 60_000) {
    super("Provider unavailable");
    this.delay = delay;
  }
}
export function count(n) {
  if (typeof n !== "number" || !Number.isSafeInteger(n) || n < 0)
    throw new ProviderError();
  return n;
}
export async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    cache: "no-store",
    signal: AbortSignal.timeout(9000),
  });
  const retry = response.headers.get("retry-after");
  const reset =
    response.headers.get("x-ratelimit-remaining") === "0"
      ? Number(response.headers.get("x-ratelimit-reset")) * 1000 - Date.now()
      : 0;
  if (!response.ok || retry)
    throw new ProviderError(
      Math.max(
        60000,
        reset || 0,
        retry ? Number(retry) * 1000 || Date.parse(retry) - Date.now() || 0 : 0,
      ),
    );
  const body = await response.json();
  if (!body || body.errors?.length || body.error) throw new ProviderError();
  return body;
}
export async function github() {
  const base = "https://api.github.com",
    user = base + "/users/" + handle;
  const headers = { "User-Agent": "Sanjeet-Portfolio" };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = "Bearer " + token;
  const profile = await request(user, { headers });
  if (
    profile.login !== handle ||
    !/^https:\/\/avatars\.githubusercontent\.com\//.test(profile.avatar_url)
  )
    throw new ProviderError();
  const total = count(profile.public_repos),
    followers = count(profile.followers);
  const owned = new Map();
  for (let page = 1; ; page++) {
    const list = await request(
      user +
        "/repos?type=owner&sort=pushed&per_page=100" +
        (page === 1 ? "" : "&page=" + page),
      { headers },
    );
    if (!Array.isArray(list) || (!list.length && page === 1 && total))
      throw new ProviderError();
    for (const r of list) {
      if (
        r.owner?.login !== handle ||
        typeof r.fork !== "boolean" ||
        typeof r.private !== "boolean" ||
        !r.name ||
        !/^[\w.-]+$/.test(r.name)
      )
        throw new ProviderError();
      if (!r.fork && !r.private) {
        if (!Number.isFinite(Date.parse(r.pushed_at)))
          throw new ProviderError();
        owned.set(r.name, {
          name: r.name,
          pushed: r.pushed_at,
          stars: count(r.stargazers_count),
        });
      }
    }
    if (list.length < 100) break;
    if (page > Math.ceil(total / 100)) throw new ProviderError();
  }
  const repos = [...owned.values()];
  let weeks;
  if (token)
    try {
      const data = await request(base + "/graphql", {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({
          query:
            "query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}",
          variables: { login: handle },
        }),
      });
      const calendar =
        data.data.user.contributionsCollection.contributionCalendar.weeks.map(
          (week) =>
            week.contributionDays.map((day) => count(day.contributionCount)),
        );
      if (calendar.length >= 52) weeks = calendar;
    } catch {}
  return {
    total,
    followers,
    avatar: profile.avatar_url,
    stars: repos.reduce((s, r) => s + r.stars, 0),
    recent: repos.slice(0, 4),
    weeks,
  };
}
export async function leetcode() {
  const custom = process.env.LEETCODE_PROVIDER_URL;
  const headers = {
    "Content-Type": "application/json",
  };
  if (custom && process.env.LEETCODE_PROVIDER_KEY)
    headers.Authorization = "Bearer " + process.env.LEETCODE_PROVIDER_KEY;
  const body = await request(custom || "https://leetcode.com/graphql/", {
    method: "POST",
    headers,
    body: JSON.stringify({
      query:
        "query Profile($username:String!){matchedUser(username:$username){username profile{ranking} submitStatsGlobal{acSubmissionNum{difficulty count}}}}",
      variables: { username },
    }),
  });
  const u = body.data?.matchedUser;
  if (u?.username?.toLowerCase() !== username) throw new ProviderError();
  const rows = u.submitStatsGlobal?.acSubmissionNum;
  if (!Array.isArray(rows)) throw new ProviderError();
  const [total, easy, medium, hard] = ["All", "Easy", "Medium", "Hard"].map(
    (key) => count(rows.find((row) => row.difficulty === key)?.count),
  );
  if (total !== easy + medium + hard) throw new ProviderError();
  return {
    total,
    easy,
    medium,
    hard,
    rank: u.profile?.ranking == null ? undefined : count(u.profile.ranking),
  };
}
