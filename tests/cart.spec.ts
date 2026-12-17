import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
const envPasswordVariable = process.env.SAUCE_PASSWORD;
let inventoryPage: InventoryPage;
let cartPage: CartPage;
if (!envPasswordVariable) {
  throw new Error(
    "Missing SAUCE_PASSWORD create a .env file at the project root ",
  );
}

test.beforeEach(async ({ page }) => {
  // given a user connected to the store
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login("standard_user", envPasswordVariable);
  // and the user is redirected to the inventory page
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
});

test("Add one product to the cart", async ({ page }) => {
  // When the user  clicks on the add to cart button

  await inventoryPage.addProduct("Sauce Labs Backpack");
  //then the cart picto displays the number in red
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
});

test("Add two products to the cart", async ({ page }) => {
  // When the user  clicks on the add to cart button of the first product

  await inventoryPage.addProduct("Sauce Labs Backpack");
  // And the user  clicks on the add to cart button of the second product
  await inventoryPage.addProduct("Sauce Labs Bolt T-Shirt");
  //then the cart picto displays 2 products in red
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("2");
});

test("Add a product to the cart and delete it ", async ({ page }) => {
  // When the user clicks on the add to cart button
  await inventoryPage.addProduct("Sauce Labs Backpack");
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

test("Cart page displays the added products", async ({ page }) => {
  // user connected to the store and on the inventory page : géré dans le beforeEach
  // user will add two products to the cart
  await inventoryPage.addProduct("Sauce Labs Backpack");
  await inventoryPage.addProduct("Sauce Labs Bolt T-Shirt");
  // user redirected to the cart
  await page.getByTestId("shopping-cart-link").click();
  await expect(page).toHaveURL(/cart\.html/);
  // then the cart must display the two products added to the cart
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("2");
  await expect(cartPage.productName()).toHaveText([
    "Sauce Labs Backpack",
    "Sauce Labs Bolt T-Shirt",
  ]);
});

test("remove a product from the cart", async ({ page }) => {
  // given a user with two products in the cart
  await inventoryPage.addProduct("Sauce Labs Backpack");
  await inventoryPage.addProduct("Sauce Labs Bolt T-Shirt");
  // and the user is on the cart page
  await page.getByTestId("shopping-cart-link").click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("2");
  // when the user clicks on the remove button of the backpack
  await page.getByTestId("remove-sauce-labs-backpack").click();
  // then the cart badge displays 1
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
  // and only the Bolt T-Shirt remains in the cart
  await expect(cartPage.productName()).toHaveText(["Sauce Labs Bolt T-Shirt"]);
});
