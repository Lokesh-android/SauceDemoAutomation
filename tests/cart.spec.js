const {test,expect}=require('@playwright/test');
const {LoginPage}=require('../pages/LoginPage');
const constants=require('../data/constants');
const users=require('../data/users');
const {CartPage} =require('../pages/CartPage');
const {Inventory}=require('../pages/Inventory');


let lgnPage;
let invPage;
let cart;

test.beforeEach(async({page})=>{
    lgnPage = new LoginPage(page);
    invPage = new Inventory(page);
    cart = new CartPage(page);
    await lgnPage.open();
    await lgnPage.login(users.standardUser.username, users.standardUser.password);
})

test('cart badged updated when adding products',async({page})=>{
    await invPage.addToCart(constants.text.sauceLabsBackpackText);
    await invPage.addToCart(constants.text.sauceLabsBikeLightText);

   await cart.goToCart();
   await expect(page).toHaveURL(constants.urls.cart);
   const itemNames = await cart.getAllcartNames();
    expect(itemNames).toEqual([constants.text.sauceLabsBackpackText, constants.text.sauceLabsBikeLightText]);

})

test('product can be removed from cart',async({page})=>{
     await invPage.addToCart(constants.text.sauceLabsBackpackText);
    await invPage.addToCart(constants.text.sauceLabsBikeLightText);
    await cart.goToCart();
    await cart.removeFromCart(constants.text.sauceLabsBackpackText); 


    const count = await cart.getCartItemCount();
    expect(count).toBe(1);

    const remainingName = await cart.getAllcartNames();
    expect(remainingName).toEqual([constants.text.sauceLabsBikeLightText]);
})


test('Add product to cart and proceed to checkout',async({page})=>{

    await invPage.addToCart(constants.text.sauceLabsBackpackText);
    await invPage.addToCart(constants.text.sauceLabsBikeLightText);
    await cart.goToCart();

    await cart.clickOnCheckout();
    await cart.fillInformation(constants.checkoutData.firstName, constants.checkoutData.lastName, constants.checkoutData.postalCode);
    await cart.continueToOverview();
   
    await expect(page).toHaveURL(constants.urls.checkout2Url);

    const subTotal = await cart.getSubTotal();
    const tax = await cart.getTax();
    const total = await cart.getTotal();

    expect(total).toBeCloseTo(subTotal + tax, 2);

    await cart.clickFinishBtn();
    await expect(page).toHaveURL(constants.urls.thankyouPageUrl)

    await expect(cart.completeheaderbtn).toHaveText('Thank you for your order!');
        

}
)
