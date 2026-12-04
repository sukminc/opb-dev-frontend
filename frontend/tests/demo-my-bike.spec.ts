import { expect, test } from "@playwright/test";

test.describe("My Bikes demo", () => {
  test("login, add bikes, book a service, and see the shop inbox", async ({
    page,
  }) => {
    await page.goto("/demo/my-bike");

    await expect(page.locator("h1")).toContainText("My Bikes.");
    await expect(page.locator("main")).toContainText("Interactive demo");
    await expect(page.locator("main")).not.toContainText("GEARS");

    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page.getByTestId("bike-aethos")).toBeVisible();
    await expect(page.getByTestId("bike-domane")).toBeVisible();
    // Real catalog photos from the shop's public catalog, not icons.
    // (Presence + source asserted here; the CDN fetch itself can be slow in
    // the test sandbox, so visibility is checked on the live site.)
    await expect(
      page.getByTestId("bike-aethos").locator("img")
    ).toHaveCount(1);
    await expect(
      page.getByTestId("bike-domane").locator("img")
    ).toHaveCount(1);
    await expect(page.getByTestId("bike-domane").locator("img")).toHaveAttribute(
      "src",
      /sefiles\.net/
    );
    // Buy link goes to the real product page on the shop's website —
    // a plain link, no Lightspeed integration.
    await expect(
      page
        .getByTestId("bike-domane")
        .getByRole("link", { name: "Buy on the shop website" })
    ).toHaveAttribute(
      "href",
      "https://shop.gearsbikeshop.com/product/trek-domane-al-2-gen-4-1258665-1.htm"
    );

    await page
      .getByTestId("bike-aethos")
      .getByRole("button", { name: "Want it" })
      .click();
    await page
      .getByTestId("bike-domane")
      .getByRole("button", { name: "I own this" })
      .click();

    await page.getByTestId("tab-alerts").click();
    await expect(page.locator("main")).toContainText("S-Works Aethos");
    await expect(page.locator("main")).toContainText("On sale now");

    await page.getByTestId("tab-bikes").click();
    await expect(page.getByTestId("mybike-domane")).toContainText("Owned");
    await page
      .getByTestId("mybike-domane")
      .getByRole("button", { name: "Book service" })
      .click();

    await expect(page.locator("main")).toContainText("SN-2025-0417");
    await page.getByRole("button", { name: /Full Tune-Up/ }).click();
    await page.getByRole("button", { name: "Confirm booking" }).click();

    await expect(page.locator("main")).toContainText("You're booked!");
    await expect(page.locator("main")).toContainText("Email sent to the shop");
    await expect(page.locator("main")).toContainText("SN-2025-0417");
    await expect(page.locator("main")).toContainText("Shimano Claris");
    await expect(page.locator("main")).toContainText("Alex Kim");

    await page
      .getByRole("button", { name: "See what the shop receives" })
      .click();
    await expect(page.locator("main")).toContainText("Shop inbox");
    await expect(page.getByTestId("shop-booking-0")).toContainText("Alex Kim");
    await expect(page.getByTestId("shop-booking-0")).toContainText("Domane AL 2");
    await expect(page.getByTestId("shop-booking-0")).toContainText("Full Tune-Up");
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
