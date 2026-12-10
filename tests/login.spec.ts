import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
const envPasswordVariable = process.env.SAUCE_PASSWORD;

if (!envPasswordVariable) {
  throw new Error(
    "Missing SAUCE_PASSWORD create a .env file at the project root ",
  );
}
let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});
test("Locked out user", async ({ page }) => {
  // when the user fill the lockedOutUser name and password
  await loginPage.login("locked_out_user", envPasswordVariable);
  // then an error message : Epic sadface: Sorry, this user has been locked out. must be displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
});

test("Successful Login test with standard user", async ({ page }) => {
  // when the user fill the lockedOutUser name and password
  await loginPage.login("standard_user", envPasswordVariable);
  // then  the user is redirected to /inventory.html page
  await expect(page).toHaveURL(/inventory\.html/);
  // And the product secondary header with products is displayed with the products images
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
});

test("wrong authentification message error", async ({ page }) => {
  // When the user Type his userName and password
  await loginPage.login("standard_user", "wrong_password");
  // Then a error message must be displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  // and the authentication is failed and the client stays on the page
  await expect(page).toHaveURL("https://www.saucedemo.com/");
});

test("Empty username field", async ({ page }) => {
  // When the user leaves the username field empty
  await loginPage.login("", envPasswordVariable);
  // Then the error message "Epic sadface: Username is required" is displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Username is required",
  );
});

test("Empty password field", async ({ page }) => {
  // When the user types standard_user in the username field
  await loginPage.login("standard_user", "");
  // and the user clicks on the login button
  // Then the error message "Epic sadface: Password is required" is displayed
  await expect(page.getByRole("alert")).toHaveText(
    "Epic sadface: Password is required",
  );
});
