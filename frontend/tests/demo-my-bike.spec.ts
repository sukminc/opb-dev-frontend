import { expect, test } from "@playwright/test";

test.describe("My Bikes demo", () => {
  test("login, add a bike, request a service, and see the shop inbox", async ({
    page,
  }) => {
    await page.goto("/demo/my-bike");

    await expect(page.locator("h1")).toContainText("My Bikes.");
    await expect(page.locator("main")).toContainText("Interactive demo");
    await expect(page.locator("main")).not.toContainText("GEARS");
    // Service-passport framing: a request, not a confirmed booking.
    await expect(page.locator("main")).not.toContainText("You're booked!");
    await expect(page.locator("main")).toContainText(
      "the shop confirms your drop-off time"
    );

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
    // Dream garage / Watching is Phase 2 — no "Want it" in the demo.
    await expect(
      page.getByTestId("bike-aethos").getByRole("button", { name: "Want it" })
    ).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("Watching");

    await page
      .getByTestId("bike-domane")
      .getByRole("button", { name: "I own this" })
      .click();

    await page.getByTestId("tab-alerts").click();
    await expect(page.locator("main")).toContainText("Service reminder");
    await expect(page.locator("main")).not.toContainText("On sale now");

    await page.getByTestId("tab-bikes").click();
    await expect(page.getByTestId("mybike-domane")).toContainText("Owned");
    await page
      .getByTestId("mybike-domane")
      .getByRole("button", { name: "Request service" })
      .click();

    await expect(page.locator("main")).toContainText("SN-2025-0417");
    await page.getByRole("button", { name: /Full Tune-Up/ }).click();
    await page.getByRole("button", { name: "Send service request" }).click();

    await expect(page.locator("main")).toContainText("Request sent!");
    await expect(page.locator("main")).toContainText(
      "The shop will confirm your drop-off time"
    );
    await expect(page.locator("main")).toContainText("Request sent to the shop");
    await expect(page.locator("main")).toContainText("SN-2025-0417");
    await expect(page.locator("main")).toContainText("Shimano Claris");
    await expect(page.locator("main")).toContainText("Alex Kim");
    await expect(page.locator("main")).not.toContainText("You're booked!");

    await page
      .getByRole("button", { name: "See what the shop receives" })
      .click();
    await expect(page.locator("main")).toContainText("Shop inbox");
    await expect(page.getByTestId("shop-request-0")).toContainText(
      "Awaiting confirmation"
    );
    await expect(page.getByTestId("shop-request-0")).toContainText("Alex Kim");
    await expect(page.getByTestId("shop-request-0")).toContainText("Domane AL 2");
    await expect(page.getByTestId("shop-request-0")).toContainText("Full Tune-Up");
    await expect(page.getByTestId("shop-request-0")).toContainText(
      "New service request"
    );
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
