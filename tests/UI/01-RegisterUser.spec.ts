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
  await expect(page).toHaveURL(links.signupPage);

  // Fill up the credentials
  await page.getByLabel("Mr.").click();

  const nameLocator = page.locator('[data-qa="name"]');
  await Promise.all([expect(nameLocator).toBeVisible()]);

  const currentName = await nameLocator.inputValue();

  if (currentName.trim() !== user.name) {
    await nameLocator.fill(user.name);
  }
  await page.getByLabel("Password").fill(user.password);

  const qa = (id: string) => page.locator(`[data-qa="${id}"]`);

  await qa("days").selectOption("1");
  await qa("months").selectOption("January");
  await qa("years").selectOption("2000");

  await page.getByLabel("Sign up for our newsletter!").check();
  await page.getByLabel("Receive special offers from our partners!").check();

  const addressFields = {
    first_name: user.firstName,
    last_name: user.lastName,
    company: user.company,
    address: user.address1,
    address2: user.address2,
    state: user.state,
    city: user.city,
    zipcode: user.zipCode,
    mobile_number: user.mobileNumber,
  };
  const createAccount = page.locator('[data-qa="create-account"]');

  for (const [field, value] of Object.entries(addressFields)) {
    await qa(field).fill(value);
  }
  await qa("country").selectOption("United States");
  await createAccount.click();

  await expect(page).toHaveURL(links.accountCreated);
  await expect(
    page.getByRole("heading", { name: "Account Created!" }),
  ).toBeVisible();
});
