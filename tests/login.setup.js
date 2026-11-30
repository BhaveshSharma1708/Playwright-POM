const { test, expect } = require('@playwright/test');
const BasePage =require('../pages/BasePage');
const LoginPage =require('../pages/LoginPage');
const path =require('path');
const fs =require('fs');

const authFile = path.join(__dirname ,'../playwright/.auth/user.json');

test('Rahul Shetty', async ({ browser }) => {

    fs.mkdirSync(path.dirname(authFile),{recursive:true});

    const context = await browser.newContext();
    const page = await context.newPage();

    const loginpage = new LoginPage(page);
    await loginpage.navigation();
    await loginpage.login('Mox@gmail.com','Bhaveshbest@1')
    await expect(page.locator('div[class="left mt-1"] h3')).toHaveText('Automation');
    await page.context().storageState({path:authFile});

    // const products = page.locator('div.col-lg-4.col-md-6');

    //console.log('Product count:', await products.count());// console.log('products list', await products.allTextContents());
//     const product = products.nth(1);
//     const button =product.getByRole('button',{name:'Add To Cart'});
//     await button.click();
//    await page.pause();


});