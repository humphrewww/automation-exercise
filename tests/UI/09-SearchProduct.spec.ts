import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("Search Product", async ({ page }) => {
  const product = "Green Side Placket Detail T-Shirt";

  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Navigate to products page
  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL(links.products);
  await expect(
    page.getByRole("heading", { name: "All Products" }),
  ).toBeVisible();

  // Search Product
  await page.getByPlaceholder("Search Product").click();
  await page.getByPlaceholder("Search Product").fill(product);
  await page.locator("#submit_search").click();

  // Expect that Searched Products is visible
  await expect(
    page.getByRole("heading", { name: "Searched Products" }),
  ).toBeVisible();

  const products = page.locator(".features_items .product-image-wrapper");
  await expect(products.first()).toBeVisible();

  for (const item of await products.all()) {
    await expect(item).toBeVisible();
    await expect(item.locator(".productinfo p")).toContainText(product, {
      ignoreCase: true,
    });
  }
});
