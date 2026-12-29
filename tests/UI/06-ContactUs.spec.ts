import path from "path";
import { test, expect } from "../fixtures/baseTest";
import { links, credentials } from "../utils/loginCredentials";

test("Contact Us", async ({ page }) => {
  const user = credentials.validCredentials;
  const filePath = path.resolve(__dirname, "../../uploads/sample-file.pdf");

  // Navigate to home page
  await page.goto(links.homePage);
  await expect(page).toHaveURL(links.homePage);

  // Click Contact Us
  await page.getByRole("link", { name: "Contact us" }).click();
  await expect(page).toHaveURL(links.contactUs);
  await expect(
    page.getByRole("heading", { name: "Get In Touch" }),
  ).toBeVisible();

  // Fill Name, Email, and Subject
  await page.getByPlaceholder("Name").fill(user.name);
  await page.getByPlaceholder("Email").first().fill(user.emailAddress);
  await page.getByPlaceholder("Subject").fill(user.subject);
  await page.getByPlaceholder("Your Message Here").fill(user.message);

  // Upload File
  await page.locator('input[name="upload_file"]').setInputFiles(filePath);

  // Click Submit button
  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toBe("Press OK to proceed!");
    await dialog.accept();
  });

  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.locator(".status.alert.alert-success")).toHaveText(
    "Success! Your details have been submitted successfully.",
  );

  await page.locator("a.btn.btn-success", { hasText: "Home" }).click();
  await expect(page).toHaveURL(links.homePage);
});
