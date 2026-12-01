const BasePage = require('./BasePage');
const {expect} =require('@playwright/test');
class CartPage extends BasePage{
   constructor(page){
    super(page);
    
    this.cartButton =this.page.locator('button:has-text("Cart")');
    this.checkoutButton =this.page.locator('button:has-text("Checkout")');
   }

   async cart(){
     await this.cartButton.first().click();
     await expect(this.page.locator('div[class="cartSection"] h3')).toHaveText('ZARA COAT 3');
     await expect(this.checkoutButton).toBeVisible();
   }

}
module.exports= CartPage;