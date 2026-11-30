const BasePage = require('./BasePage');
class DashboardPage extends BasePage{
    constructor(page){
        super(page);
        this.products=this.page.locator('div.col-lg-4.col-md-6');
    }

    async selectProduct(productName){
        await this.page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
        const product = this.products.filter({hasText:productName});
        const button = product.getByRole('button',{name:'Add To Cart'});
        await button.click();
    }
}
module.exports=DashboardPage;