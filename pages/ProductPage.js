import {expect} from "@playwright/test";

export class ProductPage {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator(".title");
        this.inventoryList = page.locator(".inventory_list");
        this.inventoryItems = page.locator(".inventory_item");
        this.inventoryNames = page.locator(".inventory_item_name");
        this.inventoryPrices = page.locator(".inventory_item_price");
        this.inventoryImages = page.locator(".inventory_item_img");
        this.addToCartButtons = page.locator(".inventory_item button[data-test^='add-to-cart']");
        this.shopCartIcon = page.locator(".shopping_cart_link");
    }

    // Verify Home Page URL
    async verifyPageUrl() 
    {
        await expect(this.page).toHaveURL(/inventory.html/);
    }
    
    // Verify Products Page Title
    async verifyPageTitle() 
    {
        await expect(this.pageTitle).toHaveText("Products");
    }

    // Verify Home Page Inventory List
    async verifyHomePageList() 
    {
        await expect(this.inventoryList).toBeVisible();
    }

    // Verify Shop Cart Icon Visible
    async verifyShopCartIcon() 
    {
        await expect(this.shopCartIcon).toBeVisible();
    }

    // Verify Count of List
    async verifyInventoryCount(expectedCount = 6) 
    {
        await expect(this.inventoryItems).toHaveCount(expectedCount);
    }

    // Get All Inventory Names
    async getInventoryNames() 
    {
        return await this.inventoryNames.allTextContents();
    }

    // Print All Inventory Names
    async printInventoryNames() 
    {
        const names = await this.getInventoryNames();
        for (const name of names) 
        {
            console.log("Inventory Name: ", name);
        }
    }

    // Add a specific product to cart
    async addProductToCart(productName) 
    {
        const product = this.inventoryItems.filter({hasText: productName});
        await expect(product).toBeVisible();
        await product.getByRole("button", {name: "Add to cart"}).click();
    }

    // Open cart
    async clickShopCartIcon() {
        await this.shopCartIcon.click();
    }
}