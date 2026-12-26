import {test, expect} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage";
import {ProductPage} from "../pages/ProductPage";
import {CartPage} from "../pages/CartPage";

const credentials = JSON.parse(JSON.stringify(require("../config/credentials.json")));
const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));

test("Verify Cart Page", async({page}) => {
    const login = new LoginPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const productName = testData.products.product1;

    await page.goto(testData.application.url);
    await login.enterUsername(credentials.standardUser.username);
    await login.enterPassword(credentials.standardUser.password);
    await login.clickOnLoginButton();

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
    await expect(page).toHaveURL(/inventory\.html/);

    await product.addProductToCart(productName);
    await product.clickShopCartIcon();
    await cart.clickCheckout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
});