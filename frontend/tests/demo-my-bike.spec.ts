import { expect, test } from "@playwright/test";

test.describe("My Bikes demo", () => {
  test("login, add bikes from the catalog, and see sale and service alerts", async ({
    page,
  }) => {
    await page.goto("/demo/my-bike");

    await expect(page.locator("h1")).toContainText("My Bikes.");
    await expect(page.locator("main")).toContainText("Interactive demo");

    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page.getByTestId("bike-aethos")).toBeVisible();
    await expect(page.getByTestId("bike-domane")).toBeVisible();

    await page
      .getByTestId("bike-aethos")
      .getByRole("button", { name: "Want it" })
      .click();
    await page
      .getByTestId("bike-domane")
      .getByRole("button", { name: "I own this" })
      .click();

    await page.getByTestId("tab-bikes").click();
    await expect(page.getByTestId("mybike-aethos")).toContainText("Watching");
    await expect(page.getByTestId("mybike-domane")).toContainText("Owned");

    await page.getByTestId("tab-alerts").click();
    await expect(page.locator("main")).toContainText("S-Works Aethos");
    await expect(page.locator("main")).toContainText("goes on sale");
    await expect(page.locator("main")).toContainText("Domane AL 2");
    await expect(page.locator("main")).toContainText("6-month check");
  });

  test("brand filter narrows the catalog", async ({ page }) => {
    await page.goto("/demo/my-bike");

    await page.getByRole("button", { name: "Log in" }).click();
    await page.getByRole("button", { name: "Trek", exact: true }).click();
    await expect(page.getByTestId("bike-domane")).toBeVisible();
    await expect(page.getByTestId("bike-aethos")).toHaveCount(0);
  });

  test("solutions card links to the demo", async ({ page }) => {
    await page.goto("/");

    const demoLink = page.locator("#solutions a[href='/demo/my-bike']").first();
    await expect(demoLink).toContainText("Try the interactive demo");
    await demoLink.click();
    await expect(page).toHaveURL(/\/demo\/my-bike/);
  });
});
