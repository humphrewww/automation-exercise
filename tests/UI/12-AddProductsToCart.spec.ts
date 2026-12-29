import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("Add Products to Cart", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Navigate to products page
  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL(links.products);
  await expect(
    page.getByRole("heading", { name: "All Products" }),
  ).toBeVisible();

  // Hover the first product then click 'Add to cart'
  const firstProduct = page.locator(".product-image-wrapper").first();
  const firstItem = {
    name: (await firstProduct
      .locator(".product-overlay p")
      .textContent())!.trim(),
    price: (await firstProduct
      .locator(".product-overlay h2")
      .textContent())!.trim(),
  };
  await firstProduct.hover();
  await firstProduct.locator(".product-overlay .add-to-cart").click();

  // Expect that the product is successfully added to cart
  await expect(page.locator(".modal-content")).toBeVisible();
  await expect(
    page.locator(".modal-content").getByRole("heading", { name: "Added!" }),
  ).toBeVisible();
  await expect(
    page
      .locator(".modal-content")
      .getByText("Your product has been added to cart."),
  ).toBeVisible();

  // Continue Shopping
  await page
    .locator(".modal-content")
    .getByRole("button", { name: "Continue Shopping" })
    .click();

  // Hover the second product and click 'Add to cart'
  const secondProduct = page.locator(".product-image-wrapper").nth(1);
  const secondItem = {
    name: (await secondProduct
      .locator(".product-overlay p")
      .textContent())!.trim(),
    price: (await secondProduct
      .locator(".product-overlay h2")
      .textContent())!.trim(),
  };
  await secondProduct.hover();
  await secondProduct.locator(".product-overlay .add-to-cart").click();

  // Expect that the product is successfully added to cart
  await expect(page.locator(".modal-content")).toBeVisible();
  await expect(
    page.locator(".modal-content").getByRole("heading", { name: "Added!" }),
  ).toBeVisible();
  await expect(
    page
      .locator(".modal-content")
      .getByText("Your product has been added to cart."),
  ).toBeVisible();

  // Continue Shopping
  await page
    .locator(".modal-content")
    .getByRole("button", { name: "Continue Shopping" })
    .click();

  // Navigate to cart page
  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page).toHaveURL(links.cart);

  // Expect that the products added to cart are visible
  const cartRows = page.locator("#cart_info_table tbody tr");
  await expect(cartRows).toHaveCount(2);

  for (const item of [firstItem, secondItem]) {
    const row = cartRows.filter({ hasText: item.name });
    await expect(row).toBeVisible();
    await expect(row.locator(".cart_price")).toHaveText(item.price);
    await expect(row.locator(".cart_quantity")).toHaveText("1");
    await expect(row.locator(".cart_total_price")).toHaveText(item.price);
  }
});
