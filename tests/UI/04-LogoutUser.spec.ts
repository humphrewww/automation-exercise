import { test, expect } from "../fixtures/baseTest";
import { links, credentials } from "../utils/loginCredentials";
import { link } from "node:fs";

test("Logout User", async ({ page }) => {
  const user = credentials.validCredentials;

  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);
  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();

  // Login using Valid Credentials
  await page.getByRole("link", { name: " Signup / Login" }).click();
  await expect(page).toHaveURL(links.loginPage);

  await page.locator('[data-qa="login-email"]').click();
  await page.locator('[data-qa="login-email"]').fill(user.emailAddress);

  await page.locator('[data-qa="login-password"]').click();
  await page.locator('[data-qa="login-password"]').fill(user.password);

  await page.locator('[data-qa="login-button"]').click();
  await expect(page).toHaveURL(links.homePage);

  // Logout
  await page.getByRole("link", { name: "Logout" }).click();
  await expect(page).toHaveURL(links.loginPage);
});
