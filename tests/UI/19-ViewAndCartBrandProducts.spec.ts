import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("View and Cart Brand Products", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Navigate to product page
  await page.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL(links.products);

  // Expect that the 'Brand' side bar is visible
  await expect(page.getByRole("heading", { name: "Brands" })).toBeVisible();

  // Click on any brand name (example: Polo)
  await page.getByRole("link", { name: /Polo/i }).click();
  await expect(
    page.getByRole("heading", { name: /Brand\s*-\s*.+\s*Products/i }),
  ).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`^${links.brandProducts}.+$`));

  // Click on another brand (example: Babyhug)
  await page.getByRole("link", { name: /Babyhug/i }).click();
  await expect(
    page.getByRole("heading", { name: /Brand\s*-\s*.+\s*Products/i }),
  ).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`^${links.brandProducts}.+$`));
});
