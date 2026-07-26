const { expect } = require("@playwright/test");

class CartPage {

    /*
      @param {import('@playwright/test').Page} page
     */

    constructor(page) {

        this.page = page;
        this.productTable = page.locator("tbody");
        this.deliveryAddress = page.locator("#address_delivery");
        this.billingAddress = page.locator("#address_invoice");
    }

    async validateProductAddedInCart(productTitle) {

        await expect(this.productTable.locator("[id*='product'] h4").getByText(productTitle)).toBeVisible();
        const price = await this.productTable.locator("[id*='product']").filter({ hasText: `${productTitle}` }).locator(".cart_total p").textContent();
        const priceDetails = price.split(" ");
        await expect(parseInt(priceDetails[1])).toBeGreaterThan(0);
    }

    async checkOutProduct(productTitle) {

        await this.validateProductAddedInCart(productTitle);
        //await this.page.getByRole("button",{name : 'Proceed To Checkout'}).click();
        await this.page.locator(".check_out").click();
        await this.deliveryAddress.waitFor({ state: "visible" });
        await this.billingAddress.waitFor({ state: "visible" });
    }

    async removeProductFromCart(productTitle) {

        
        const totalProductsInCart = await this.page.locator("tr[id*='product']").count();
        console.log(totalProductsInCart);
        console.log(typeof(totalProductsInCart));
        
        await this.validateProductAddedInCart(productTitle);
        
        await this.page.locator("tbody").locator("tr[id*='product']").nth(totalProductsInCart - 3).locator("a[class='cart_quantity_delete']").click();
        await this.productTable.waitFor({status : "visible"});
    }

}

module.exports = { CartPage };