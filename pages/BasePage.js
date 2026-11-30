class BasePage{

    constructor(page){
        this.page=page;
    }

    async navigation(){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async fill(locator,value){
        await locator.fill(value);
    }

    async click(locator){
        await locator.click();
    }
}
module.exports=BasePage;