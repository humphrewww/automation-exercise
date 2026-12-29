import { test, expect } from "@playwright/test";
import { links, credentials } from "../utils/loginCredentials";

test("Remove Products From Cart", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Add products to cart
  const product = page.locator(".product-image-wrapper").first();
  await product.hover();
  await product.locator(".product-overlay .add-to-cart").click();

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

  // Remove items in cart
  await page.locator("a.cart_quantity_delete").first().click();

  // Expect that the cart is empty
  await expect(page.getByText("Cart is empty!")).toBeVisible();
});
