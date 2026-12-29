import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("Products Category", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Expect that the Category in the left side bar is visible
  await expect(page.getByRole("heading", { name: "Category" })).toBeVisible();

  // Click the 'Women' category to collapse, then click one category
  await page.getByRole("link", { name: "Women" }).click();
  await page.locator("#Women").getByRole("link", { name: "Dress" }).click();

  // Expect that the category selected is displayed
  await expect(
    page.getByRole("heading", { name: /Women\s*-\s*Dress\s*Products/i }),
  ).toBeVisible();

  // Click the 'Men' category to collapse, then click one category
  await page.getByRole("link", { name: /\bMen$/i }).click();
  await page.locator("#Men").getByRole("link", { name: "Tshirts" }).click();

  // Expect that the category selected is displayed
  await expect(
    page.getByRole("heading", { name: /Men\s*-\s*Tshirts\s*Products/i }),
  ).toBeVisible();
});
