import {expect} from "@playwright/test";

export class CheckoutPage {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator(".title");
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.postalCode = page.getByPlaceholder("Zip/Postal Code");
        this.continueButton = page.getByRole("button", {name: "Continue"});
        this.cancelButton = page.getByRole("button", {name: "Cancel"});
        this.finishButton = page.getByRole("button", {name: "Finish"});
        this.errorMessage = page.locator("[data-test='error']");
        this.summaryItems = page.locator(".cart_item");
        this.paymentInfo = page.locator(".summary_info .summary_value_label").nth(0);
        this.shippingInfo = page.locator(".summary_info .summary_value_label").nth(1);
        this.itemTotal = page.locator(".summary_subtotal_label");
        this.tax = page.locator(".summary_tax_label");
        this.total = page.locator(".summary_total_label");
        this.completeHeader = page.locator(".complete-header");
        this.completeText = page.locator(".complete-text");
        this.backHomeButton = page.getByRole("button", {name: "Back Home"});
    }

    async verifyCheckoutStepUrl(step = "checkout-step-one") {
        await expect(this.page).toHaveURL(new RegExp(step));
    }

    async verifyPageTitle(title) {
        await expect(this.pageTitle).toHaveText(title);
    }

    async enterFirstName(firstName) {
        await this.firstName.fill(firstName);
    }

    async enterLastName(lastName) {
        await this.lastName.fill(lastName);
    }

    async enterPostalCode(postalCode) {
        await this.postalCode.fill(postalCode);
    }

    async enterCustomerDetails(firstName, lastName, postalCode) {
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterPostalCode(postalCode);
    }

    async verifyContinueButtonEnabled() {
        await expect(this.continueButton).toBeEnabled();
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async clickCancel() {
        await this.cancelButton.click();
    }

    async verifyErrorMessage(message) {
        await expect(this.errorMessage).toContainText(message);
    }

    async verifyOverview() {
        await expect(this.summaryItems).toHaveCount(1);
        await expect(this.paymentInfo).toBeVisible();
        await expect(this.shippingInfo).toBeVisible();
        await expect(this.itemTotal).toBeVisible();
        await expect(this.tax).toBeVisible();
        await expect(this.total).toBeVisible();
    }

    async verifyFinishButtonEnabled() {
        await expect(this.finishButton).toBeEnabled();
    }

    async clickFinish() {
        await this.finishButton.click();
    }

    async verifyOrderComplete() {
        await expect(this.completeHeader).toHaveText("Thank you for your order!");
        await expect(this.completeText).toBeVisible();
    }

    async clickBackHome() {
        await this.backHomeButton.click();
    }
}