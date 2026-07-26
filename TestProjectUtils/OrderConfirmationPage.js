const {expect} = require('@playwright/test');

class OrderConfirmationPage {

constructor(page) {

    this.page = page;
    this.msg1 = page.locator(".col-sm-9").locator("h2 b");
    this.msg2 = page.locator(".col-sm-9").locator("p");
}

async orderConfirmationMessages() {

    await expect(this.msg1).toHaveText("Order Placed!");
    await expect(this.msg2).toHaveText("Congratulations! Your order has been confirmed!");
}

async downloadInvoice() {

    const downloadResponse = this.page.waitForEvent("download");
    await this.page.getByRole("link",{name : 'Download Invoice', exact : true}).click();
    const download = await downloadResponse;
    

}

}

module.exports = {OrderConfirmationPage};