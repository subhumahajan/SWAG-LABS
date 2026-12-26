import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { loginAsStandardUser } from "../utilis/testHelper";

const testData = JSON.parse(JSON.stringify(require("../config/testData.json")));

test("Verify Login With Valid Credentials", async({page}) =>
{
    const login = new LoginPage(page);

    await page.goto(testData.application.url);
    await login.verifyPageURL();
    await login.verifyPageTitle();
    await loginAsStandardUser(page);
    await expect(page).toHaveURL(/inventory\.html/);
});