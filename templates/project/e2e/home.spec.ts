import { expect, test } from "@playwright/test";

// Smoke test: proves Playwright, the web server and the build work together. Replace it with real flows.
test("the home page renders", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
