import { test, expect } from "@playwright/test";

const envPasswordVariable = process.env.SAUCE_PASSWORD;
if (!envPasswordVariable) {
  throw new Error(
    "Missing SAUCE_Password create a .env file at the project root ",
  );
}
test("Catalog displays 6 products", async ({ page }) => {
  // given a user on the website
  await page.goto("https://www.saucedemo.com/");
  // When the user is loggedin
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  //
  await page.getByRole("button", { name: "Login" }).click();
  // THen the user is redirected to the catalog page inventory.html
  await expect(page).toHaveURL(/inventory\.html/);
  // and the catalog must be visible
  await expect(page.getByTestId("inventory-container")).toBeVisible();
  // and the catalog must include 6 items
  await expect(page.getByTestId("inventory-item")).toHaveCount(6);
});

test("check sort items A->Z ", async ({ page }) => {
  // given a user on the website
  await page.goto("https://www.saucedemo.com/");
  // When the user is loggedin
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  await page.getByRole("button", { name: "Login" }).click();
  // Then the user is redirected to the inventory page
  await expect(page.getByTestId("inventory-container")).toBeVisible();
  // And the number of items displayed is 6
  await expect(page.getByTestId("inventory-item")).toHaveCount(6);
  // And sorting items for A to Z works is operational
  const containerProducts = await page
    .getByTestId("inventory-item-name")
    .allTextContents();

  const copyContainerProducts = [...containerProducts].sort();
  expect(containerProducts).toEqual(copyContainerProducts);
  console.log(copyContainerProducts);
});

test("check sort items Z->A ", async ({ page }) => {
  // given a user on the website
  await page.goto("https://www.saucedemo.com/");
  // When the user is loggedin
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  await page.getByRole("button", { name: "Login" }).click();
  // Then the user is redirected to the inventory page
  await expect(page.getByTestId("inventory-container")).toBeVisible();
  // And the number of items displayed is 6
  await expect(page.getByTestId("inventory-item")).toHaveCount(6);
  // And sorting items for A to Z works is operational
  await page
    .getByTestId("product-sort-container")
    .selectOption("Name (Z to A)");

  const containerProducts = await page
    .getByTestId("inventory-item-name")
    .allTextContents();

  const copyContainerProducts = [...containerProducts].sort().reverse();
  expect(containerProducts).toEqual(copyContainerProducts);
  console.log(copyContainerProducts);
});

test("check sort items by price low -> high", async ({ page }) => {
  // given a user on the website
  await page.goto("https://www.saucedemo.com/");
  // When the user is loggedin
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  await page.getByRole("button", { name: "Login" }).click();
  // Then the number of items displayed is 6
  await expect(page.getByTestId("inventory-item")).toHaveCount(6);
  // When the user sorts by price, low to high
  await page
    .getByTestId("product-sort-container")
    .selectOption("Price (low to high)");
  // Then the prices are displayed in ascending order
  const priceTexts = await page
    .getByTestId("inventory-item-price")
    .allTextContents(); // ["$7.99", "$9.99", ...] → des TEXTES
  const prices = priceTexts.map((text) => Number(text.replace("$", ""))); // → [7.99, 9.99, ...] des NOMBRES
  const expectedPrices = [...prices].sort((a, b) => a - b); // tri NUMÉRIQUE croissant
  expect(prices).toEqual(expectedPrices);
});

test("check sort items by price high -> low", async ({ page }) => {
  // given a user on the website
  await page.goto("https://www.saucedemo.com/");
  // When the user is loggedin
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(envPasswordVariable);
  await page.getByRole("button", { name: "Login" }).click();
  // Then the number of items displayed is 6
  await expect(page.getByTestId("inventory-item")).toHaveCount(6);
  // When the user sorts by price, high to low
  await page
    .getByTestId("product-sort-container")
    .selectOption("Price (high to low)");
  // Then the prices are displayed in descending order
  const priceTexts = await page
    .getByTestId("inventory-item-price")
    .allTextContents();
  const prices = priceTexts.map((text) => Number(text.replace("$", "")));
  const expectedPrices = [...prices].sort((a, b) => b - a); // tri NUMÉRIQUE décroissant
  expect(prices).toEqual(expectedPrices);
});
