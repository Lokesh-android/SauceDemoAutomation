const {test,expect} = require('@playwright/test');
const {loginPage} = require('../pages/LoginPage');
const users = require('../data/users')
const constants = require('../data/constants');
const {inventory} = require('../pages/Inventory');

let lgnPage;
let invPage;

test.beforeEach(async({page})=>{
    lgnPage = new loginPage(page);
    invPage = new inventory(page);
    await lgnPage.open();

})

test('cart badged updated when adding products',async({page})=>{

    await invPage.addToCart(constants.text.sauceLabsBackpackText);
    await invPage.addToCart(constants.text.sauceLabsBikeLightText);
    const cartCount = await invPage.getCardCount();
    await expect(cartCount).toBe(2);

})


test('price sorted',async({page})=>{
    invPage.sortBy(constants.sortOptions.priceAsc);
    const prices = await invPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a,b)=>a-b); 
    await expect(prices).toEqual(sortedPrices);

})