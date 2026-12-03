import { test, expect } from "@playwright/test";

const envPasswordVariable = process.env.SAUCE_PASSWORD;

if (!envPasswordVariable) {
  throw new Error(
    "Missing SAUCE_Password create a .env file at the project root ",
  );
}
test("Locked out user", async ({ page }) => {
  // Given a user on the homepage
  await page.goto("https://www.saucedemo.com/");
  // when the user fill the lockedOutUser name and password
  await page.getByPlaceholder("Username").fill("locked_out_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  // and the user clicks on the login button
  await page.getByRole("button", { name: "Login" }).click();
  // then an error message : Epic sadface: Sorry, this user has been locked out. must be displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
});

test("Successful Login test with standard user", async ({ page }) => {
  // Given a user on https://www.saucedemo.com/
  await page.goto("https://www.saucedemo.com/");

  // When The user Type his standard_user on the usernameField
  await page.getByPlaceholder("Username").fill("standard_user");
  // and the user type the secret_sauce on the password field
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  // and the user click on the login button
  await page.getByRole("button", { name: "Login" }).click();
  // then  the user is redirected to /inventory.html page
  await expect(page).toHaveURL(/inventory\.html/);
  // And the product secondary header with products is displayed with the products images
  await expect(page.getByText("Products")).toBeVisible();
});

test("wrong authentification message error", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  // When the user Type his userName and password
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_Dsauce");
  // And the user clicks on the login button
  await page.getByRole("button", { name: "Login" }).click();
  // Then a error message must be displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  // and the authentication is failed and the client stays on the page
  await expect(page).toHaveURL("https://www.saucedemo.com/");
});

test("Empty username field", async ({ page }) => {
  // Given a user on https://www.saucedemo.com/
  await page.goto("https://www.saucedemo.com/");
  // When the user leaves the username field empty
  await page.getByPlaceholder("Username").fill("");
  // and the user types secret_sauce in the password field
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  // and the user clicks on the login button
  await page.getByRole("button", { name: "Login" }).click();
  // Then the error message "Epic sadface: Username is required" is displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Username is required",
  );
});

test("Empty password field", async ({ page }) => {
  // Given a user on https://www.saucedemo.com/
  await page.goto("https://www.saucedemo.com/");
  // When the user types standard_user in the username field
  await page.getByPlaceholder("Username").fill("standard_user");
  // and the user leaves the password field empty
  await page.getByPlaceholder("Password").fill("");
  // and the user clicks on the login button
  await page.getByRole("button", { name: "Login" }).click();
  // Then the error message "Epic sadface: Password is required" is displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Password is required",
  );
});
