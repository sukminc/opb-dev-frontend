import { expect, test } from "@playwright/test";

test.describe("Solutions", () => {
  test("solutions section leads with the bike shop", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#solutions")).toContainText("Small Business Solutions");
    await expect(page.locator("#solutions")).toContainText("Start with the bike shop.");
    await expect(page.locator("#solutions")).toContainText("Scenario 1 — A local bike shop");
    await expect(page.locator("#solutions")).toContainText("Planned scenario");
    await expect(page.locator("#solutions")).toContainText("Not a client project");
    await expect(page.locator("#solutions")).toContainText("Try the interactive demo");
    await expect(page.locator("#solutions")).toContainText("Same idea, different shop");
    await expect(page.locator("a[href='#solutions']").first()).toBeVisible();
  });

  test("no prices are shown up front", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("main")).not.toContainText("$2,500");
    await expect(page.locator("main")).not.toContainText("$1,500");
    await expect(page.locator("main")).not.toContainText("From $");
    await expect(page.locator("#pricing")).toHaveCount(0);
    await expect(page.locator("#faq")).toHaveCount(0);
  });
});
