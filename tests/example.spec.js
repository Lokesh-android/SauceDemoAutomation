const {test,expect} = require('@playwright/test');
const {loginPage} = require('../pages/LoginPage');
const users = require('../data/users')
const constants = require('../data/constants');

let lgnPage;

test.beforeEach(async({page})=>{
    lgnPage = new loginPage(page);
    await lgnPage.open();
})

test('user login with valid credentials @smoke', async({page})=>{

  await lgnPage.login(users.standardUser.username, users.standardUser.password);
  await expect(page).toHaveURL(constants.urls.inventory);
  await expect(page.locator('.title')).toHaveText(constants.text.productTitle);

  
});