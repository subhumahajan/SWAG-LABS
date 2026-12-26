import {test, expect} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
const credentials = JSON.parse(JSON.stringify(require("../config/credentials.json")));
const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));

test("Verify Product Page", async({page}) =>
{
    const login = new LoginPage(page);
    const product = new ProductPage(page);

    await page.goto(testData.application.url);
    await login.verifyPageURL();
    await login.verifyPageTitle();
    await login.enterUsername(credentials.standardUser.username);
    await login.enterPassword(credentials.standardUser.password);
    await login.verifyLoginButton();
    await login.clickOnLoginButton();

    await product.verifyPageUrl();
    await product.verifyPageTitle();
    await product.verifyHomePageList();
    await product.verifyShopCartIcon();
    await product.verifyInventoryCount();

    const inventoryNames = await product.getInventoryNames();
    expect(inventoryNames).toContain(testData.products.product4);

    await product.printInventoryNames();
    await product.addProductToCart(testData.products.product1);
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
    await product.clickShopCartIcon();
    await expect(page).toHaveURL(/cart\.html/);
    
});
