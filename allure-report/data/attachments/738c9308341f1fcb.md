# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: swag-labs.spec.js >> Smoke Test Suite >> 2. Verify Product Page
- Location: tests\swag-labs.spec.js:33:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /cartt/
Received string:  "https://www.saucedemo.com/cart.html"
Timeout: 5000ms

Call log:
  - Expect "soft toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/cart.html"

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, 1 items": "1"
  - text: Your Cart
- main:
  - text: QTY Description 1
  - button "View details for Sauce Labs Backpack": Sauce Labs Backpack
  - text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
  - button "Remove"
  - button "Continue Shopping"
  - button "Checkout"
- contentinfo:
  - list:
    - listitem:
      - link "X":
        - /url: https://x.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | import { LoginPage } from "../pages/LoginPage";
  3   | import { ProductPage } from "../pages/ProductPage";
  4   | import { CartPage } from "../pages/CartPage";
  5   | import { CheckoutPage } from "../pages/CheckoutPage";
  6   | import { loginAsStandardUser } from "../utilis/testHelper";
  7   | const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));
  8   | 
  9   | test.describe("Smoke Test Suite", () => 
  10  | {
  11  |     let login;
  12  |     let product;
  13  |     let cart;
  14  |     let checkout;
  15  | 
  16  |     test.beforeEach(async ({ page }) => {
  17  |         login = new LoginPage(page);
  18  |         product = new ProductPage(page);
  19  |         cart = new CartPage(page);
  20  |         checkout = new CheckoutPage(page);
  21  | 
  22  |         await page.goto(testData.application.url);
  23  |     });
  24  | 
  25  |     test("1. Verify Login With Valid Credentials", async ({ page }) => {
  26  |         await login.verifyPageURL();
  27  |         await login.verifyPageTitle();
  28  |         await loginAsStandardUser(page);
  29  |         await expect(page).toHaveURL(/inventory/);
  30  |         await page.waitForTimeout(2000);
  31  |     });
  32  | 
  33  |     test("2. Verify Product Page", async ({ page }) => {
  34  |         await loginAsStandardUser(page);
  35  | 
  36  |         await product.verifyPageUrl();
  37  |         await product.verifyPageTitle();
  38  |         await product.verifyHomePageList();
  39  |         await product.verifyShopCartIcon();
  40  |         await product.verifyInventoryCount();
  41  | 
  42  |         const inventoryNames = await product.getInventoryNames();
  43  |         expect(inventoryNames).toContain(testData.products.product4);
  44  |         await page.waitForTimeout(2000);
  45  | 
  46  |         await product.addProductToCart(testData.products.product1);
  47  |         await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  48  |         await product.clickShopCartIcon();
> 49  |         await expect.soft(page).toHaveURL(/cartt/);
      |                                 ^ Error: expect(page).toHaveURL(expected) failed
  50  |         await page.waitForTimeout(2000);
  51  |     });
  52  | 
  53  |     test("3. Verify Cart Page", async ({ page }) => {
  54  |         const productName = testData.products.product1;
  55  |         await loginAsStandardUser(page);
  56  | 
  57  |         await product.addProductToCart(productName);
  58  |         await product.clickShopCartIcon();
  59  |         await page.waitForTimeout(2000);
  60  | 
  61  |         await cart.verifyPageUrl();
  62  |         await cart.verifyPageTitle();
  63  |         await cart.verifyCartItemCount(1);
  64  |         await cart.verifyCartItemVisible(productName);
  65  |         await page.waitForTimeout(2000);
  66  | 
  67  |         const cartItemNames = await cart.getCartItemNames();
  68  |         expect(cartItemNames).toContain(productName);
  69  | 
  70  |         await cart.removeProduct(productName);
  71  |         await cart.verifyCartItemCount(0);
  72  | 
  73  |         await cart.clickContinueShopping();
  74  |         await expect(page).toHaveURL(/inventory/);
  75  |         await page.waitForTimeout(2000);
  76  | 
  77  |         await product.addProductToCart(productName);
  78  |         await product.clickShopCartIcon();
  79  |         await cart.clickCheckout();
  80  |         await expect(page).toHaveURL(/checkout-step-one/);
  81  |         await page.waitForTimeout(2000);
  82  |     });
  83  | 
  84  |     test("4. Verify Checkout Validation", async ({ page }) => {
  85  |         await loginAsStandardUser(page);
  86  |         await product.addProductToCart(testData.products.product1);
  87  |         await product.clickShopCartIcon();
  88  |         await cart.clickCheckout();
  89  |         
  90  |         await page.waitForTimeout(2000);
  91  |         await checkout.verifyCheckoutStepUrl();
  92  |         await checkout.verifyPageTitle("Checkout: Your Information");
  93  |         await checkout.verifyContinueButtonEnabled();
  94  |         await checkout.clickContinue();
  95  |         await checkout.verifyErrorMessage("Error: First Name is required");
  96  |         await page.waitForTimeout(2000);
  97  |     });
  98  | 
  99  |     test("5. Complete Checkout Successfully", async ({ page }) => {
  100 |         await loginAsStandardUser(page);
  101 |         await product.addProductToCart(testData.products.product1);
  102 |         await product.clickShopCartIcon();
  103 |         await cart.clickCheckout();
  104 | 
  105 |         await page.waitForTimeout(2000);
  106 |         await checkout.enterCustomerDetails(
  107 |             testData.customer.firstName,
  108 |             testData.customer.lastName,
  109 |             testData.customer.postalCode
  110 |         );
  111 |         await page.waitForTimeout(2000);
  112 |         await checkout.verifyContinueButtonEnabled();
  113 |         await checkout.clickContinue();
  114 |         await page.waitForTimeout(2000);
  115 | 
  116 |         await checkout.verifyCheckoutStepUrl("checkout-step-two");
  117 |         await checkout.verifyPageTitle("Checkout: Overview");
  118 |         await checkout.verifyOverview();
  119 |         await checkout.verifyFinishButtonEnabled();
  120 |         await checkout.clickFinish();
  121 |         await page.waitForTimeout(2000);
  122 | 
  123 |         await checkout.verifyPageTitle("Checkout: Complete!");
  124 |         await checkout.verifyOrderComplete();
  125 |         await checkout.clickBackHome();
  126 |         await expect(page).toHaveURL(/inventory/);
  127 |         await page.waitForTimeout(2000);
  128 |     });
  129 | });
```