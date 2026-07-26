const { test, expect } = require('@playwright/test');

class ProductSearchPage {

    constructor(page) {

        this.page = page;
        //this.productsLink = page.locator(".navbar-nav").filter({hasText:'Products'});
        this.productsLink = page.locator(".navbar-nav").getByText("Products");
        this.catg = page.locator("[data-parent= '#accordian']");
        this.womenSubCatg = page.locator("#Women").locator("li"); //page.locator("[href='#Women']"); //page.locator("[href = '#Women']");
        this.men = page.locator("#Men");

        this.productTxtBox = page.getByPlaceholder("Search Product");
        this.searchIcon = page.locator("#submit_search");
        this.viewProduct = page.locator(".fa-plus-square");

        this.productDetails = page.locator(".product-information");
        this.cartConfirmPage = page.locator(".modal-content");

        this.productTable = page.locator("tbody");

    }

    async naviagateToProducts() {

        await this.productsLink.click();
    }

    async validateProductAccordian() {

        await this.naviagateToProducts();
        const totCategory = await this.page.locator(".panel-title").count();
        let womenDresses;
        let womenTops;
        let womenSaree;

        await this.catg.nth(0).click();
        await this.womenSubCatg.first().click();
        womenDresses = await this.page.locator(".productinfo").locator("p").allTextContents();
        console.log(womenDresses);

        await this.womenSubCatg.nth(1).click();
        womenTops = await this.page.locator(".productinfo").locator("p").allTextContents();
        console.log(womenTops);

        await this.womenSubCatg.nth(2).click();
        womenSaree = await this.page.locator(".productinfo").locator("p").allTextContents();
        console.log(womenSaree);

        if (womenDresses === womenTops && womenTops === womenSaree) {
            console.log('Yes programmer is fool');
        }

    }

    async searchProduct(desiredProduct) {

        await this.naviagateToProducts();
        await this.productTxtBox.fill(desiredProduct);
        await this.searchIcon.click();
        await this.viewProduct.click();

        const productTitle = await this.productDetails.locator("h2").textContent();
        //assertions before adding a product to the cart

        //1. check default Quantity of product

        await expect(this.productDetails.locator("#quantity")).toHaveValue("1");
        //let defaultQty = await this.productDetails.locator("#quantity").textContent();
        let defaultQty = parseInt(await this.productDetails.locator("#quantity").getAttribute("value"));
        if (defaultQty === 1) {
            console.log('Is default quantity showing on UI as 1 ? : Yes, Assertion passed');
        } else {
            console.log('Default QTY mismatched');
        }

        //2. Check if product is In-stock or out of Stock
        await expect(this.productDetails.filter({ hasText: ' In Stock' })).toBeVisible();
        let response = await this.productDetails.filter({ hasText: ' In Stock' }).isVisible();
        if (response) {
            console.log('Product is in stock, Please go ahead and add in cart to proceed further');
        }

        //3. Assert if product price is visible and has valid price

        let priceText = await this.productDetails.locator("span").nth(1).textContent();
        console.log(priceText);
        let priceDetails = priceText.split(" ");
        await expect(parseInt(priceDetails[1])).toBeGreaterThan(0);
        console.log(priceDetails);
        if (priceText.toUpperCase().includes("RS") && priceDetails[1] > 0) {
            console.log("Product currency is showing correctly on View Product page : " + priceDetails[0]
                + " and valid price of product is : " + priceDetails[1]);
        }

        await this.addProductToCart();

        return productTitle;

    }

    async addProductToCart() {

        await this.productDetails.getByRole("button", { name: ' Add to cart' }).click();

        //assetions for confirmation text to be shown on UI
        await expect(this.cartConfirmPage.locator("h4").getByText("Added!")).toBeVisible();
        await expect(this.cartConfirmPage.locator(".modal-body p").getByText('Your product has been added to cart.')).toBeVisible();
        await this.naviagateToCartPage();
        await this.productTable.waitFor({state:"visible"});

    }

    async naviagateToCartPage() {
        await this.cartConfirmPage.getByRole("link", 'View Cart').click();
    }

}

module.exports = { ProductSearchPage };