class CartPage{

    constructor(page){
        this.page=page;
        this.cartlink = page.locator('[data-test="shopping-cart-badge"]');
        this.itemNames = page.locator('[data-test="inventory_item_name"]');
        this.cartitems = page.locator('data-test="inventory-item_name"');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstnameInput = page.locator('[data-test="firstName"]');
        this.lastnameInput = page.locator('[data-test="lastName"]');
        this.postalcodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.subTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.totalPrice = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.completeheaderbtn = page.locator('[data-test="complete-header"]');

    }

    async goToCart(){
        await this.cartlink.click();
    }


    async getAllcartNames(){

        return await this.itemNames.allTextContents();

}

    async removeFromCart(productName){
        const item = this.getCartItem(productName);
        await item.getByRole('button', {name: 'Remove'}).click();
        }

    getCartItem(productName){
        return this.cartitems.filter({hasText: productName});
    }

    async getCartItemCount(){
        return this.cartitems.count();
        
    }
   
    async clickOnCheckout(){
        await this.checkoutButton.click();
    }
   
    async fillInformation(firstName, lastName, postalCode){
        await this.firstNameInput.fill(firstName);
        await this.lastnameInput.fill(lastName);
        await this.postalcodeInput.fill(postalCode)

   } 

   async continueToOverview(){
    await this.continueButton.click();
   }

   async getSubTotal(){
    const text = await this.subtotal.textContent();
    return pareseFloat(text.replace('Item total: $', ''));

}

    async getTax(){
        const text = await this.tax();
        return parseFloat(text.replace('Tax: $', ''));
    }

    async getTotal(){
        const total = await this.totalPrice.textContent();
        return parseFloat(text.replace('Total: $', ''));
    }

    async clickFinishBtn(){
        await this.finishButton.click();
    }

    // async getCompleteHeader(){
    //     await this.completeheaderbtn().toHave
    // }


}
module.exports = {CartPage};