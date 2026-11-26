import { test, expect } from "@playwright/test";
import { links, credentials } from "../utils/loginCredentials";

test("Register User", async ({ page }) => {
    const user = credentials.validCredentials;

    // Navigate to Login Page
    await page.goto(links.loginPage);
    await expect(page).toHaveURL(links.loginPage);

    // Start Signup
    await page.locator('[data-qa="signup-name"]').fill(user.name);
    await page.locator('[data-qa="signup-email"]').fill(user.emailAddress);
    await page.getByRole("button", { name: "Signup" }).click();
    await expect(page).toHaveURL(links.signupPage);

    // Fill up the credentials
    await page.getByLabel("Mr.").click();

    const nameLocator = page.locator('[data-qa="name"]');
    await expect(nameLocator).toBeVisible();
    const currentName = await nameLocator.inputValue();

    if (currentName.trim() !== user.name) {
        await nameLocator.fill(user.name);
    }
})