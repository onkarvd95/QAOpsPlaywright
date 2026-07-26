const {expect} = require('@playwright/test');

class PlaceOrderPage {

    constructor(page) {

        this.page = page;
        this.reviewOrderTable = page.locator("table");
    }

    async validateProductDetailsBeforePlaceOrder(productTitle) {
        
        await expect(this.reviewOrderTable.locator("[id*=product]").getByText(productTitle)).toBeVisible();
    }

    async writeFeedBackBeforePlacingOrder(feedbackText) {
        
        this.page.locator(".form-control").fill(feedbackText);
    }

    async placeOrder(productTitle, feedbackText) {

        await this.validateProductDetailsBeforePlaceOrder(productTitle);
        await this.writeFeedBackBeforePlacingOrder(feedbackText);
        await this.page.getByRole("link",{name : 'Place Order', exact : true}).click();
        await this.page.locator("div .control-label").first().waitFor({state:"visible"});
    }
}

module.exports = {PlaceOrderPage};