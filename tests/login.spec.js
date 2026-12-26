import {test, expect} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage";
const credentials = JSON.parse(JSON.stringify(require("../config/credentials.json")));
const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));


test("Verify Login With Valid Credentials", async({page}) =>
{
    const login = new LoginPage(page);

    await page.goto(testData.application.url);
    await login.verifyPageURL();
    await login.verifyPageTitle();
    await login.enterUsername(credentials.standardUser.username);
    await login.enterPassword(credentials.standardUser.password);
    await login.verifyLoginButton();
    await login.clickOnLoginButton();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);
    
    // Verify inventory page loaded
    await expect(page.locator(".inventory_list")).toBeVisible();
    
    await page.waitForTimeout(3000);
});