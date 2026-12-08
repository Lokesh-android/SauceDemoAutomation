class Inventory {

    constructor(page){
        this.page=page;
       this.inventoryItems=page.locator('[data-test="inventory_item"]');
       this.cartBadge=page.locator('.shopping_cart_badge');
       this.sortDropdown=page.locator('[data-test="product_sort_container"]');
       this.itemPrices=page.locator('[data-test="inventory_item_price"]');

    }


    getProductCard(productName){
        return this.inventoryItems.filter({ hasText: productName });

    }
    

    async addToCart(productName){
        const product = this.getProductCard(productName);
        await product.getByrole('button', { name: 'Add to cart' }).click();

    }

    async getCardCount(){
        const hasBadge = await this.cartBadge.count();
        if(hasBadge===0){
            return 0;
        }
        return parseInt(await this.cartBadge.textContent(), 10);
    }

async sortBy(optionValue){  
    await this.sortDropdown.selectOption({value: optionValue});

}

async getAllProductPrices(){

    const priceTexts = await this.itemPrices.allTextContents();
    return priceTexts.map((p)=>parseFloat(p.replace('$','')));


}



}
module.exports = {Inventory};