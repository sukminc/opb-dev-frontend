import { expect, test } from "@playwright/test";

test.describe("Solutions-first homepage", () => {
  test("hero leads with the bike shop app and the demo", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1").first()).toContainText(
      "My Bikes — the app for your local bike shop."
    );
    await expect(page.locator("main")).toContainText("10+ years in QA & data");
    await expect(page.locator("main")).toContainText("You own your system");
    await expect(page.locator("main")).toContainText("Senior SDET");
    await expect(page.locator("section a[href='/demo/my-bike']").first()).toContainText(
      "See the live demo"
    );
  });

  test("process, why-me and inquiry form render", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#process")).toContainText("Tell me how your shop runs");
    await expect(page.locator("#why-me")).toContainText("Why a QA engineer?");
    await expect(page.locator("#contact")).toContainText("Tell me how your shop runs.");
    await expect(page.locator("#contact form")).toBeVisible();
    await expect(page.locator("#contact select[name='business']")).toBeVisible();
    await expect(page.locator("#contact textarea[name='message']")).toBeVisible();
    await expect(page.locator("#contact button[type='submit']")).toContainText("Send inquiry");
  });
});
