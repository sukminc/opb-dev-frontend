import { expect, test } from "@playwright/test";

test.describe("My Bike demo", () => {
  test("demo flow registers a bike and books a service", async ({ page }) => {
    await page.goto("/demo/my-bike");

    await expect(page.locator("h1")).toContainText("My Bike.");
    await expect(page.locator("main")).toContainText("Interactive demo");

    await page.locator("button", { hasText: "Register my bike" }).click();
    await expect(page.locator("text=My bikes").first()).toBeVisible();
    await expect(page.locator("main")).toContainText("Trek Domane AL 2");

    await page.locator("button", { hasText: "Book service" }).click();
    await expect(page.locator("text=Book service").first()).toBeVisible();

    await page.locator("button", { hasText: "Confirm booking" }).click();
    await expect(page.locator("text=You're booked!")).toBeVisible();
    await expect(page.locator("main")).toContainText("Confirmation sent to");
    await expect(page.locator("main")).toContainText("service history");
  });

  test("solutions card links to the demo", async ({ page }) => {
    await page.goto("/");

    const demoLink = page.locator("#solutions a[href='/demo/my-bike']").first();
    await expect(demoLink).toContainText("Try the interactive demo");
    await demoLink.click();
    await expect(page).toHaveURL(/\/demo\/my-bike/);
  });
});
