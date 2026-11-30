const {test,expect}=require('@playwright/test');
const DashboardPage =require('../pages/DashboardPage')

test('Dashboard Product test',async ({page})=>{
       const dashboard = new DashboardPage(page);
       await dashboard.selectProduct('ZARA COAT 3');
       await page.pause();
})