import {test, expect} from "@playwright/test";
import {ProductPage} from "../pages/ProductPage";
import {CartPage} from "../pages/CartPage";
import {CheckoutPage} from "../pages/CheckoutPage";
import { loginAsStandardUser } from "../utilis/testHelper";

const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));

test("Verify checkout validation", async({page}) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await page.goto(testData.application.url);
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

test("Complete checkout successfully", async({page}) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await page.goto(testData.application.url);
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
    await expect(page).toHaveURL(/inventory\.html/);
});