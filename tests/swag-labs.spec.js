import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { loginAsStandardUser } from "../utilis/testHelper";
const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));

test.describe("Smoke Test Suite", () => 
{
    let login;
    let product;
    let cart;
    let checkout;

    test.beforeEach(async ({ page }) => {
        login = new LoginPage(page);
        product = new ProductPage(page);
        cart = new CartPage(page);
        checkout = new CheckoutPage(page);

        await page.goto(testData.application.url);
    });

    test("1. Verify Login With Valid Credentials", async ({ page }) => {
        await login.verifyPageURL();
        await login.verifyPageTitle();
        await loginAsStandardUser(page);
        await expect(page).toHaveURL(/inventory/);
    });

    test("2. Verify Product Page", async ({ page }) => {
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
        await expect(page).toHaveURL(/cart/);
    });

    test("3. Verify Cart Page", async ({ page }) => {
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

        await cart.clickContinueShopping();
        await expect(page).toHaveURL(/inventory/);

        await product.addProductToCart(productName);
        await product.clickShopCartIcon();
        await cart.clickCheckout();
        await expect(page).toHaveURL(/checkout-step-one/);
    });

    test("4. Verify Checkout Validation", async ({ page }) => {
        await loginAsStandardUser(page);
        await product.addProductToCart(testData.products.product1);
        await product.clickShopCartIcon();
        await cart.clickCheckout();

        await checkout.verifyCheckoutStepUrl();
        await checkout.verifyPageTitle("Checkout: Your Information");
        await checkout.verifyContinueButtonEnabled();
        await checkout.clickContinue();
        await checkout.verifyErrorMessage("Error: First Name is required");
    });

    test("5. Complete Checkout Successfully", async ({ page }) => {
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
    });
});