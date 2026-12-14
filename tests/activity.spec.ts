import { test, expect } from "@playwright/test";
test("a stale profile stays usable while the other provider recovers", async ({
  page,
}) => {
  const now = Date.now();
  let attempts = 0;
  await page.route("**/api/github*", (route) =>
    route.fulfill({
      json: {
        synced: now - 600000,
        stale: true,
        data: {
          total: 3,
          followers: 9,
          avatar: "https://avatars.githubusercontent.com/u/1",
          stars: 4,
          recent: [],
        },
      },
    }),
  );
  await page.route("https://avatars.githubusercontent.com/**", (route) =>
    route.abort(),
  );
  await page.route("**/api/leetcode*", (route) =>
    route.fulfill(
      ++attempts === 1
        ? { status: 503, json: { stale: true } }
        : {
            json: {
              synced: now,
              data: { total: 12, easy: 4, medium: 5, hard: 3 },
            },
          },
    ),
  );
  await page.goto("/");
  const strip = page.locator(".strip");
  await expect(strip).toContainText("Stale");
  await expect(strip).toContainText("Stats temporarily unavailable");
  await expect(strip).toContainText("3 GitHub public repos");
  await page.getByRole("button", { name: "Refresh" }).click();
  await expect(strip).toContainText("12 LeetCode solved");
  await expect(strip).toContainText("IST");
  await expect(page.getByText("Refresh on cooldown")).toBeDisabled();
  await expect(page.getByText("Stale ·").first()).toBeVisible();
});
