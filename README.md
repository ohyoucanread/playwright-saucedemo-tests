# Playwright tests for Sauce Demo

End-to-end tests for the [Sauce Demo](https://www.saucedemo.com) web shop, written with [Playwright](https://playwright.dev) and TypeScript.

## Scenarios covered

**Login** (`tests/login.spec.ts`)

- Successful login with `standard_user`: the user lands on the products page
- Wrong password: an error message is shown and the user stays on the login page
- Locked out user: an error message says the account is locked
- Empty username: an error message asks for the username
- Empty password: an error message asks for the password

Each test runs on Chromium, Firefox and WebKit.

**Catalog** (`tests/catalog.spec.ts`)

- The products page displays 6 products
- Default sort is by name, A → Z
- Sort by name, Z → A
- Sort by price, low → high
- Sort by price, high → low

**Cart** (`tests/cart.spec.ts`)

- Add one product: the cart badge shows 1
- Add two products: the cart badge shows 2
- Add then remove a product: the badge disappears and the "Add to cart" button is back

## Prerequisites

- [Node.js](https://nodejs.org) (tested with v26)

## Installation

```bash
npm install
npx playwright install
```

## Configuration

The test password is read from an environment variable, never written in the code.
Create a `.env` file at the project root:

```
SAUCE_PASSWORD=your_password_here
```

The `.env` file is ignored by Git. If the variable is missing, the tests stop with an explicit error message.

## Run the tests

```bash
# all tests, all browsers
npx playwright test

# one browser only
npx playwright test --project=chromium

# open the HTML report of the last run
npx playwright show-report
```
