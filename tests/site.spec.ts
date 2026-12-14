import { test, expect } from "@playwright/test";
for (const width of [360, 768, 1440])
  test("layout and controls at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/api/**", (route) =>
      route.fulfill({ status: 503, json: { stale: true } }),
    );
    await page.goto("/");
    await expect(
      page.getByText("Stats temporarily unavailable").first(),
    ).toBeVisible();
    const fits = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    await fits();
    await expect(page.locator("h1")).toContainText("Sanjeet Kumar");
    const photo = page.locator(".portrait img");
    await expect(photo).toHaveAttribute("src", /sanjeet.jpeg/);
    await photo.evaluate((img) => (img as HTMLImageElement).decode());
    await page.screenshot({
      path: test.info().outputPath("home" + width + ".png"),
    });
    if (width < 860) {
      await page.getByLabel("Menu").click();
      await expect(page.getByRole("navigation")).toBeVisible();
      await page.keyboard.press("Escape");
    }
    await page.getByLabel("Light theme").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("link", { name: "Hire Me", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Why Hire Me?" }),
    ).toBeInViewport();
    await expect(page.locator('#hire a[href^="tel:"]')).toHaveAttribute(
      "href",
      "tel:+917261075889",
    );
    await expect(page.locator("#contractor-demo, #markt-demo")).toHaveCount(2);
    await page.getByText("Run the booking demo").click();
    await page.getByRole("button", { name: "Run both" }).press("Enter");
    await expect(page.getByText("Seat unavailable")).toBeVisible();
    await expect(page.getByText("Booked", { exact: true })).toHaveCount(1);
    await page.getByText("Unprotected", { exact: true }).click();
    for (let i = 0; i < 4; i++)
      await page.getByText("Step", { exact: true }).click();
    await expect(page.getByText("Booked", { exact: true })).toHaveCount(2);
    await page.getByText("Reset", { exact: true }).click();
    await page.getByText("Context · service and seat").click();
    await expect(page.getByRole("checkbox").first()).toBeChecked();
    for (const slug of ["bookmyshow", "contractor", "markt", "labour"]) {
      await page.goto("/work/" + slug);
      await fits();
      if (slug === "contractor") {
        await page.getByRole("button", { name: "Follow contractor" }).click();
        await page.getByRole("button", { name: "Follow contractor" }).click();
        await expect(page.getByRole("status")).toContainText("Duplicate");
        await page.getByRole("button", { name: "Post job" }).click();
        await expect(page.getByRole("status")).toContainText(
          "One notification",
        );
        for (const name of [
          "Mark present",
          "+1 h overtime · 0 h",
          "Record payment",
        ])
          await page.getByRole("button", { name, exact: true }).click();
        await expect(page.getByRole("status")).toContainText("No money");
        await fits();
      }
      if (slug === "markt") {
        await page.getByRole("button", { name: "Add Headphones" }).click();
        await page.getByRole("button", { name: "Add Daypack" }).click();
        await page.getByRole("button", { name: "Remove one Daypack" }).click();
        await page.getByRole("button", { name: "Place order" }).click();
        await expect(page.getByText("Orders · 1")).toBeVisible();
        await page.getByText("Admin", { exact: true }).click();
        await expect(page.getByRole("status")).toContainText("Manage catalog");
        await page.getByText("Hide item").first().click();
        await page.getByRole("button", { name: "Customer" }).click();
        await expect(
          page.getByRole("button", { name: "Add Headphones" }),
        ).toHaveCount(0);
        await expect(page.getByText(/#1 · Headphones/)).toBeVisible();
        await fits();
      }
      if (slug === "labour") {
        await page.getByRole("slider").press("Home");
        await expect(page.getByText(/No workers in range/)).toBeVisible();
        await page.getByRole("combobox").selectOption("Plumber");
        await page.getByRole("slider").press("End");
        await expect(page.getByText("Search radius · 9 km")).toBeVisible();
        await page.locator(".worker-pin").last().click();
        await page
          .locator("#worker-map")
          .screenshot({
            path: test.info().outputPath("search" + width + ".png"),
          });
        for (const name of [
          "Dispatch job",
          "Simulate acceptance",
          "Mark complete",
          "New search",
        ])
          await page.getByRole("button", { name, exact: true }).click();
        await expect(page.getByRole("slider")).toHaveValue("5");
      }
    }
    expect(errors).toEqual([]);
  });
