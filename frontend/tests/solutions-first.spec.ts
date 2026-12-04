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

  test("all ten scenarios and the inquiry form render", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#solutions")).toContainText("Scenario 3 — Barbershop / salon");
    await expect(page.locator("#solutions")).toContainText("Scenario 7 — Small restaurant");
    await expect(page.locator("#solutions")).toContainText("Scenario 10 — Repair shop");
    await expect(page.locator("#solutions")).toContainText("More scenarios.");
    await expect(page.locator("#contact")).toContainText("Tell me how your shop runs.");
    await expect(page.locator("#contact form")).toBeVisible();
    await expect(page.locator("#contact select[name='business']")).toBeVisible();
    await expect(page.locator("#contact textarea[name='message']")).toBeVisible();
    await expect(page.locator("#contact button[type='submit']")).toContainText("Send inquiry");
  });
});
