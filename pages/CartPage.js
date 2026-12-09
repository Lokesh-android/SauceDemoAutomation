class CartPage {
    constructor(page) {
        this.page = page;
        this.cartlink = page.locator('[data-test="shopping-cart-link"]');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.completeheaderbtn = this.completeHeader;
        this.subTotalLabel = page.locator('[data-test="subtotal-label"]');
        this.taxLabel = page.locator('[data-test="tax-label"]');
        this.totalLabel = page.locator('[data-test="total-label"]');
    }

    async goToCart() {
        await this.cartlink.click();
    }

    async getAllcartNames() {
        return await this.itemNames.allTextContents();
    }

    async removeFromCart(productName) {
        const item = this.getCartItem(productName);
        await item.getByRole('button', {name: 'Remove'}).click();
    }

    getCartItem(productName) {
        return this.cartItems.filter({hasText: productName});
    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }

    async clickOnCheckout() {
        await this.checkoutButton.click();
    }

    async fillInformation(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continueToOverview() {
        await this.continueButton.click();
    }

    async getSubTotal() {
        return await this.getAmount(this.subTotalLabel);
    }

    async getTax() {
        return await this.getAmount(this.taxLabel);
    }

    async getTotal() {
        return await this.getAmount(this.totalLabel);
    }

    async getAmount(locator) {
        const text = await locator.textContent();
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async clickFinishBtn() {
        await this.finishButton.click();
    }
}

module.exports = {CartPage};
