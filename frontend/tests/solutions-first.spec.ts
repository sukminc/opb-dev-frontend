import { expect, test } from "@playwright/test";

test.describe("Solutions-first homepage", () => {
  test("hero leads with solutions and trust", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1").first()).toContainText(
      "Booking, payment & membership systems for local shops."
    );
    await expect(page.locator("main")).toContainText("10+ years in QA & data");
    await expect(page.locator("main")).toContainText("You own your system");
    await expect(page.locator("main")).toContainText("Also a Senior SDET");
  });

  test("pricing, process, why-me and faq render", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#pricing")).toContainText("From $2,500 build + $200/mo");
    await expect(page.locator("#pricing")).toContainText("From $1,500 build + $150/mo");
    await expect(page.locator("#pricing")).toContainText("No commission on your sales");
    await expect(page.locator("#process")).toContainText("Tell me how your shop runs");
    await expect(page.locator("#why-me")).toContainText("Why a QA engineer?");
    await expect(page.locator("#faq")).toContainText("Do you take a cut of my sales?");
    await expect(page.locator("a[href='#pricing']").first()).toBeVisible();
  });
});
