
const {expect} = require('@playwright/test');

class OrderConfirPage {

    constructor(page) {

        this.page = page;
        this.thankyouText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersButton = page.locator("[routerlink='/dashboard/myorders']");

    }

    async confirmOrder() {
    
    await expect(this.thankyouText).toHaveText(" Thankyou for the order. ");
    
    const orderNum = await this.orderId.textContent();
    console.log(orderNum);

    return orderNum;

    }

    async naviagteToOrderHistory() {
        
         await this.ordersButton.nth(0).click();
         await this.page.locator("tbody").waitFor();

    }

}

module.exports = {OrderConfirPage};