import { test, expect } from "@playwright/test";

const envPasswordVariable = process.env.SAUCE_PASSWORD;
if (!envPasswordVariable) {
  throw new Error(
    "Missing SAUCE_PASSWORD create a .env file at the project root ",
  );
}

test.beforeEach(async ({ page }) => {
  // given a user connected to the store
  await page.goto("https://www.saucedemo.com/");
  // and the user is redirected to the inventory page
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
});

test("Add one product to the cart", async ({ page }) => {
  // When the user  clicks on the add to cart button
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  //then the cart picto displays the number in red
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
});

test("Add two products to the cart", async ({ page }) => {
  // When the user  clicks on the add to cart button of the first product
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  // And the user  clicks on the add to cart button of the second product
  await page.getByTestId("add-to-cart-sauce-labs-bolt-t-shirt").click();
  //then the cart picto displays 2 products in red
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("2");
});
test("Add a product to the cart and delete it ", async ({ page }) => {
  // When the user clicks on the add to cart button
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  // then the add to cart button is replaced by the remove button
  await expect(
    page.getByTestId("add-to-cart-sauce-labs-backpack"),
  ).toBeHidden();
  // and the cart picto displays 1 product in red
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
  await expect(page.getByTestId("remove-sauce-labs-backpack")).toBeVisible();
  // When the user clicks on the remove button
  await page.getByTestId("remove-sauce-labs-backpack").click();
  // then the cart is empty
  await expect(page.getByTestId("shopping-cart-badge")).toBeHidden();
  await expect(page.getByLabel("Cart, empty")).toBeVisible();
  // and the add to cart button is displayed again
  await expect(
    page.getByTestId("add-to-cart-sauce-labs-backpack"),
  ).toBeVisible();
});

// test("Cart page displays the added products", async ({ page }) => {});
