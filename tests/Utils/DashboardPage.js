
class DashboardPage {

    constructor(page) {

        this.page = page;
        this.productTitles = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink = '/dashboard/cart']");

    }

    async searchProductAddCart(desiredProduct) {

        const titles = await this.productTitles.allTextContents();
        const totalProducts = await this.productTitles.count();

        for (let i = 0; i < totalProducts; ++i) {

            const prodName = await this.productTitles.nth(i).locator("b").textContent();
            //console.log(prodName);
            if (prodName === desiredProduct) {
                //console.log(prodName);
                await this.productTitles.nth(i).locator("text =  Add To Cart").click();
                break;
            }

        }


    }

    async navigateToCart() {

        await this.cartButton.click();
        await this.page.waitForLoadState('networkidle');
    }

}

module.exports = {DashboardPage};