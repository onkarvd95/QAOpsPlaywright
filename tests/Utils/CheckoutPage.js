
const {expect} = require('@playwright/test');

class CheckoutPage {

    constructor(page) {

        this.page = page;
        this.chkoutBtn = page.locator("[class *= 'btn-primary']");

    }

    async checkoutProuct(desiredProduct) {

        await this.page.locator('h3:has-text("${desiredProduct}")').isVisible();
       //await expect(this.page.locator("h3:has-text(desiredProduct)")).toBeVisible();
        await this.chkoutBtn.locator("text = Checkout").click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {CheckoutPage};