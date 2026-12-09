const {test,expect} = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const users = require('../data/users')
const constants = require('../data/constants');
const {Inventory} = require('../pages/Inventory');

let lgnPage;
let invPage;

test.beforeEach(async({page})=>{
    lgnPage = new LoginPage(page);
    invPage = new Inventory(page);
    await lgnPage.open();
    await lgnPage.login(users.standardUser.username, users.standardUser.password);

})

test('cart badged updated when adding products',async({page})=>{

    await invPage.addToCart(constants.text.sauceLabsBackpackText);
    await invPage.addToCart(constants.text.sauceLabsBikeLightText);
    const cartCount = await invPage.getCardCount();
    await expect(cartCount).toBe(2);

})


test('price sorted',async({page})=>{
    await invPage.sortBy(constants.sortOptions.priceAsc);
    const prices = await invPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a,b)=>a-b); 
    await expect(prices).toEqual(sortedPrices);

})