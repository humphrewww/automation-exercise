import { test, expect } from "../fixtures/baseTest";
import { links, credentials } from "../utils/loginCredentials";

test("Login Incorrect User", async ({ page }) => {
  const user = credentials.invalidCredentials;

  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);
  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();

  // Login using Invalid Credentials
  await page.getByRole("link", { name: " Signup / Login" }).click();
  await expect(page).toHaveURL(links.loginPage);

  await page.locator('[data-qa="login-email"]').click();
  await page.locator('[data-qa="login-email"]').fill(user.emailAddress);

  await page.locator('[data-qa="login-password"]').click();
  await page.locator('[data-qa="login-password"]').fill(user.password);

  await page.locator('[data-qa="login-button"]').click();

  // Expect that the credentials is incorrect
  await expect(
    page.getByText("Your email or password is incorrect!"),
  ).toBeVisible();
});
