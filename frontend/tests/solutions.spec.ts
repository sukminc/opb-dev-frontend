import { expect, test } from "@playwright/test";

test.describe("Solutions", () => {
  test("solutions section renders planned scenarios", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#solutions")).toContainText("Small Business Solutions");
    await expect(page.locator("#solutions")).toContainText("Systems for local shops.");
    await expect(page.locator("#solutions")).toContainText("Scenario 1 — A local bike shop");
    await expect(page.locator("#solutions")).toContainText("Scenario 2 — A local hand car wash");
    await expect(page.locator("#solutions")).toContainText("Planned scenario");
    await expect(page.locator("#solutions")).toContainText("Not a client project");
    await expect(page.locator("#solutions")).toContainText("$2,500 build + $200/month");
    await expect(page.locator("a[href='#solutions']").first()).toBeVisible();
  });
});
