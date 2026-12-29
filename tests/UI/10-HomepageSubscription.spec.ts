import { test, expect } from "../fixtures/baseTest";
import { links, credentials } from "../utils/loginCredentials";

test("Subscription in Home Page", async ({ page }) => {
  const user = credentials.validCredentials;

  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Expect that the Subcription is visible
  await expect(
    page.getByRole("heading", { name: "Subscription" }),
  ).toBeVisible();

  // Scroll down to Subscription
  await page
    .getByRole("heading", { name: "Subscription" })
    .scrollIntoViewIfNeeded();

  // Enter email address in the Subscription and click the arrow button
  await page.getByPlaceholder("Your email address").fill(user.emailAddress);
  await page.locator("#subscribe").click();

  // Expect if it's successfully subscribed
  await expect(
    page.getByText("You have been successfully subscribed!"),
  ).toBeVisible();
});
