import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("Product Quantity", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Click 'View Product' in any product
  await page.getByRole("link", { name: "View Product" }).first().click();
  await expect(page).toHaveURL(new RegExp(`^${links.productDetails}\\d+$`));

  // Set the Quantity to 4 then Add to Cart
  await page.locator("#quantity").fill("4");
  await page.getByRole("button", { name: "Add to cart" }).click();

  // Click 'View Cart' in modal
  await expect(page.locator(".modal-content")).toBeVisible();
  await expect(
    page.locator(".modal-content").getByRole("heading", { name: "Added!" }),
  ).toBeVisible();
  await expect(
    page
      .locator(".modal-content")
      .getByText("Your product has been added to cart."),
  ).toBeVisible();

  await page.getByRole("link", { name: "View Cart" }).click();
  await expect(page).toHaveURL(links.cart);

  // Expect that the product has the same quantity as added to cart
  await expect(page.locator(".cart_quantity")).toHaveText("4");
});
