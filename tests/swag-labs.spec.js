import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { loginAsStandardUser } from "../utilis/testHelper";
import { logger } from "../utilis/logger";
const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));

test.describe("Smoke Test Suite", () => {
    let login;
    let product;
    let cart;
    let checkout;

    test.beforeEach(async ({ page }) => {
        login = new LoginPage(page);
        product = new ProductPage(page);
        cart = new CartPage(page);
        checkout = new CheckoutPage(page);

        logger.info(`Navigating to ${testData.application.url}`);
        await page.goto(testData.application.url);
    });

    test("1. Verify Login With Valid Credentials", async ({ page }) => {
        logger.info("Starting Test 1: Verify Login With Valid Credentials");
        await login.verifyPageURL();
        await login.verifyPageTitle();
        await loginAsStandardUser(page);
        await expect(page).toHaveURL(/inventory/);
        logger.pass("Login successful and navigated to inventory page");
    });

    test("2. Verify Product Page", async ({ page }) => {
        logger.info("Starting Test 2: Verify Product Page");
        await loginAsStandardUser(page);

        await product.verifyPageUrl();
        await product.verifyPageTitle();
        await product.verifyHomePageList();
        await product.verifyShopCartIcon();
        await product.verifyInventoryCount();

        const inventoryNames = await product.getInventoryNames();
        expect(inventoryNames).toContain(testData.products.product4);

        await product.addProductToCart(testData.products.product1);
        await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
        await product.clickShopCartIcon();
        await expect.soft(page).toHaveURL(/cart/);
        logger.pass("Product page verified and item added to cart");
    });

    test("3. Verify Cart Page", async ({ page }) => {
        logger.info("Starting Test 3: Verify Cart Page");
        const productName = testData.products.product1;
        await loginAsStandardUser(page);

        await product.addProductToCart(productName);
        await product.clickShopCartIcon();

        await cart.verifyPageUrl();
        await cart.verifyPageTitle();
        await cart.verifyCartItemCount(1);
        await cart.verifyCartItemVisible(productName);

        const cartItemNames = await cart.getCartItemNames();
        expect(cartItemNames).toContain(productName);

        await cart.removeProduct(productName);
        await cart.verifyCartItemCount(0);
        logger.info(`Removed ${productName} and verified cart is empty`);

        await cart.clickContinueShopping();
        await expect(page).toHaveURL(/inventory/);

        await product.addProductToCart(productName);
        await product.clickShopCartIcon();
        await cart.clickCheckout();
        await expect(page).toHaveURL(/checkout-step-one/);
        logger.pass("Cart page verified and navigated to checkout");
    });

    test("4. Verify Checkout Validation", async ({ page }) => {
        logger.info("Starting Test 4: Verify Checkout Validation");
        await loginAsStandardUser(page);
        await product.addProductToCart(testData.products.product1);
        await product.clickShopCartIcon();
        await cart.clickCheckout();

        await checkout.verifyCheckoutStepUrl();
        await checkout.verifyPageTitle("Checkout: Your Information");
        await checkout.verifyContinueButtonEnabled();
        await checkout.clickContinue();
        await checkout.verifyErrorMessage("Error: First Name is required");
        logger.pass("Checkout validation error message verified");
    });

    test("5. Complete Checkout Successfully", async ({ page }) => {
        logger.info("Starting Test 5: Complete Checkout Successfully");
        await loginAsStandardUser(page);
        await product.addProductToCart(testData.products.product1);
        await product.clickShopCartIcon();
        await cart.clickCheckout();

        await checkout.enterCustomerDetails(
            testData.customer.firstName,
            testData.customer.lastName,
            testData.customer.postalCode
        );
        await checkout.verifyContinueButtonEnabled();
        await checkout.clickContinue();

        await checkout.verifyCheckoutStepUrl("checkout-step-two");
        await checkout.verifyPageTitle("Checkout: Overview");
        await checkout.verifyOverview();
        await checkout.verifyFinishButtonEnabled();
        await checkout.clickFinish();

        await checkout.verifyPageTitle("Checkout: Complete!");
        await checkout.verifyOrderComplete();
        await checkout.clickBackHome();
        await expect(page).toHaveURL(/inventory/);
        logger.pass("Order completed successfully and returned to inventory");
    });
});