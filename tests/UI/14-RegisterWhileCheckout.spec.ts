import { test, expect } from "../fixtures/baseTest";
import { links, credentials } from "../utils/loginCredentials";

test("Register while Checkout", async ({ page }) => {
  const user = credentials.registerWhileCheckoutCredentials;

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

  // Click 'Proceed to Checkout'
  await page.getByText("Proceed To Checkout").click();

  // Expect that the checkout modal for 'Register/Login' is visible
  await expect(page.locator(".modal-content")).toBeVisible();
  await expect(
    page.locator(".modal-content").getByRole("heading", { name: "Checkout" }),
  ).toBeVisible();
  await expect(
    page
      .locator(".modal-content")
      .getByText("Register / Login account to proceed on checkout."),
  ).toBeVisible();

  // Click 'Register/Login'
  await page.getByRole("link", { name: "Register / Login" }).click();
  await expect(page).toHaveURL(links.loginPage);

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

  await page.getByRole("link", { name: "Continue" }).click();
  await expect(page).toHaveURL(links.homePage);

  // Expect that the user is logged in
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

  // Navigate to cart page
  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page).toHaveURL(links.cart);

  // Click 'Proceed to Checkout'
  await page.getByText("Proceed To Checkout").click();
  await expect(page).toHaveURL(links.checkout);

  // Expect that the Address Details is same as the loginCredentials
  const expectedAddress = [
    `Mr. ${user.firstName} ${user.lastName}`,
    user.company,
    user.address1,
    user.address2,
    `${user.city} ${user.state} ${user.zipCode}`,
    user.country,
    user.mobileNumber,
  ];
  const descriptionMessage = "This is a test only.";

  for (const selector of ["#address_delivery", "#address_invoice"]) {
    await expect(page.locator(`${selector} li:not(:first-child)`)).toHaveText(
      expectedAddress,
    );
  }

  // Enter comment in the description box
  await page.locator("#ordermsg").getByRole("textbox").fill(descriptionMessage);

  // Click 'Place Order'
  await page.getByRole("link", { name: "Place Order" }).click();
  await expect(page).toHaveURL(links.payment);

  // Fill out card credentials
  for (const [field, value] of [
    ["name-on-card", user.name],
    ["card-number", user.cardNumber],
    ["cvc", user.cvcNumber],
    ["expiry-month", user.monthExpiration],
    ["expiry-year", user.yearExpiration],
  ]) {
    await page.locator(`[data-qa="${field}"]`).fill(value);
  }

  // Click 'Pay and Confirm Order' button
  await page.getByRole("button", { name: "Pay and Confirm Order" }).click();

  // Expect that the order is placed successfully
  await expect(page).toHaveURL(new RegExp(`^${links.paymentDone}\\d+$`));

  // Delete the account
  await page.getByRole("link", { name: "Delete Account" }).click();
  await expect(page).toHaveURL(links.deletedAccount);
  await expect(
    page.getByRole("heading", { name: "Account Deleted!" }),
  ).toBeVisible();
});
