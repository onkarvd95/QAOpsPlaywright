const {expect} = require('@playwright/test');

class OrderHistoryPage {

    constructor(page) {

        this.page = page;
        this.traceOrderIdCol = page.locator("[scope='row']");
        this.thankyouOrderDetails = page.locator(".email-preheader .tagline");
        this.orderIdThankyouPage = page.locator(".col-text");
    }

    async fetchOrderId(orderNum) 
    
    {

        const totOrders = await this.traceOrderIdCol.count();
        console.log(totOrders);
        for (let i = 0; i < totOrders; ++i) {
            const getOrderId = await this.traceOrderIdCol.nth(i).textContent();
            console.log(getOrderId);
            if (orderNum.includes(getOrderId)) {
                await this.page.locator("[class *= 'btn-primary']").nth(i).click();
                break;
            }
        }

        

        await this.thankyouOrderDetails.waitFor();
        await expect(this.thankyouOrderDetails).toHaveText("Thank you for Shopping With Us");
        await expect(await this.orderIdThankyouPage.textContent()).toBeTruthy();
    }
}

module.exports = {OrderHistoryPage};