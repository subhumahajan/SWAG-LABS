import {expect} from "@playwright/test";

export class LoginPage
{
    constructor(page)
    {
        this.page = page;

        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.button = page.locator("#login-button");
    }

    // Verify Page URL
    async verifyPageURL()
    {
        await expect(this.page).toHaveURL(/saucedemo/);
    }

    // Verify Page Title
    async verifyPageTitle()
    {
        await expect(this.page).toHaveTitle("Swag Labs");
    }
    
    // Enter Username
    async enterUsername(username)
    {
        await this.username.fill(username);
    }

    // Enter Password
    async enterPassword(password)
    {
        await this.password.fill(password)
    }

    // Verify Login Button Enabled
    async verifyLoginButton()
    {
        await expect(this.button).toBeEnabled();
    }
    
    // Click Login Button
    async clickOnLoginButton()
    {
        await this.button.click();
    }
    
}