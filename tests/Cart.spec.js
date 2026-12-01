const {test ,expect} = require('@playwright/test');
const BasePage = require('../pages/BasePage');
const DashboardPage = require('../pages/DashboardPage');
const CartPage = require('../pages/CartPage');

test('cart test' , async ({page})=>{
      const dashboard = new DashboardPage(page);
       await dashboard.selectProduct('ZARA COAT 3');
       const cart = new CartPage(page);
       await cart.cart();
       await page.pause();
});