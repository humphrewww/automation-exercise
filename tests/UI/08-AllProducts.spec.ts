import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("All Products and Product Details", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Navigate to products page
  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL(links.products);
  await expect(
    page.getByRole("heading", { name: "All Products" }),
  ).toBeVisible();

  // Expect that all items are visible
  await expect(page.locator(".features_items")).toBeVisible();

  // Click View Product in the first product
  await page.getByRole("link", { name: "View Product" }).first().click();
  await expect(page).toHaveURL(new RegExp(`^${links.productDetails}\\d+$`));

  // Expect that the details are visible
  const productInfo = page.locator(".product-information");
  await expect(productInfo).toBeVisible();
  await expect(productInfo.getByRole("heading", { level: 2 })).toBeVisible();

  for (const detail of [
    /Category:/i,
    /Rs\.\s*\d+/,
    /Availability:/i,
    /Condition:/i,
    /Brand:/i,
  ]) {
    await expect(productInfo.getByText(detail)).toBeVisible();
  }
});
