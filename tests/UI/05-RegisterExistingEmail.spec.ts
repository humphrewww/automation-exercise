import { test, expect } from "../fixtures/baseTest";
import { links, credentials } from "../utils/loginCredentials";

test("Register User", async ({ page }) => {
  const user = credentials.validCredentials;

  // Navigate to Login Page and expect that "New User Signup!" is visible
  await page.goto(links.loginPage);
  await expect(page).toHaveURL(links.loginPage);
  await expect(
    page.getByRole("heading", { name: "New User Signup!" }),
  ).toBeVisible();

  // Start Signup
  await page.locator('[data-qa="signup-name"]').fill(user.name);
  await page.locator('[data-qa="signup-email"]').fill(user.emailAddress);
  await page.getByRole("button", { name: "Signup" }).click();

  // Expect that the Email is existing
  await expect(page.getByText("Email Address already exist!")).toBeVisible();
});
