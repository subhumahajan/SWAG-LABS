import {expect} from "@playwright/test";

export class CartPage {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator(".title");
        this.cartItems = page.locator(".cart_item");
        this.cartItemNames = page.locator(".inventory_item_name");
        this.cartItemPrices = page.locator(".inventory_item_price");
        this.removeButtons = page.locator(".cart_item button");
        this.continueShoppingButton = page.getByRole("button", {name: "Continue Shopping"});
        this.checkoutButton = page.getByRole("button", {name: "Checkout"});
    }

    async verifyPageUrl() {
        await expect(this.page).toHaveURL(/cart\.html/);
    }

    async verifyPageTitle() {
        await expect(this.pageTitle).toHaveText("Your Cart");
    }

    async verifyCartItemCount(expectedCount) {
        await expect(this.cartItems).toHaveCount(expectedCount);
    }

    async verifyCartItemVisible(productName) {
        await expect(this.cartItems.filter({hasText: productName})).toBeVisible();
    }

    async getCartItemNames() {
        return await this.cartItemNames.allTextContents();
    }

    async removeProduct(productName) {
        const product = this.cartItems.filter({hasText: productName});
        await expect(product).toBeVisible();
        await product.getByRole("button", {name: "Remove"}).click();
    }

    async clickContinueShopping() {
        await this.continueShoppingButton.click();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}