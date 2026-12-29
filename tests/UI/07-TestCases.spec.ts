import { test, expect } from "../fixtures/baseTest";
import { links } from "../utils/loginCredentials";

test("Test Cases", async ({ page }) => {
  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Open the Test Case
  await page.getByRole("link", { name: "Test Cases", exact: true }).click();
  await expect(page).toHaveURL(links.testCases);
});
