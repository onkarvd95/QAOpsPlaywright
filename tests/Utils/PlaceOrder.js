const {expect} = require('@playwright/test');

class PlaceOrder {

    constructor(page) {

        this.page = page;
        this.chkoutTtl = page.locator("[class='item__title']");
        this.creditCrdTxtBox = page.locator("[value= '4542 9931 9292 2293']");
        this.expiryDate = page.locator("[class='input ddl']");
        this.cvvandName = page.locator("[class = 'input txt']");
        this.coupon = page.locator("[name='coupon']");
        this.applycoupon = page.locator("[type='submit']");
        this.succCoupnText = page.locator("[style='color: green;']");
        this.shippingEmail = page.locator("[class*='ng-untouched']");
        this.uneditedEmail = page.locator(".user__name [type='text']");
        this.placeOrder = page.locator("text = Place Order ");
        this.selectCountry = page.locator("[placeholder*='Country']");
        this.countryOptions = page.locator(".ta-results");
    }

    async validateProductDescription() {

        console.log("Product text on Place Order page is : " + await this.chkoutTtl.textContent());
        await this.chkoutTtl.isVisible();
    }

    async fillPaymentForm() {

        await this.creditCrdTxtBox.fill("");
        await this.creditCrdTxtBox.fill("5019 9045 1234");
        console.log("User entered the Credit Card Number as : " + await this.creditCrdTxtBox.inputValue());

        //await page.waitForLoadState('networkidle');
        await this.expiryDate.nth(0).selectOption("11");
        await this.expiryDate.nth(1).selectOption("30");
        await this.cvvandName.nth(0).fill("479");
        await this.cvvandName.nth(0).inputValue();
        await this.cvvandName.nth(1).fill("ONKAR V DABHOLE");
        await this.cvvandName.nth(1).inputValue();
        await this.coupon.fill("rahulshettyacademy");
        await this.applycoupon.click();

        await this.page.waitForLoadState('networkidle');
        await this.page.locator("div p").first().waitFor();

    }

    async dynamicDropdownCountry(myEmailId) 
    
    {
        await expect(this.uneditedEmail.nth(0)).toHaveText(myEmailId); //assertion

        await this.selectCountry.click();
        await this.selectCountry.pressSequentially("Ind", { delay: 200 });
        await this.countryOptions.waitFor();
        const options = await this.countryOptions.locator("button").count();
        //console.log(await countryOptions.locator("button").count());

        for (let i = 0; i < options; ++i) {
            const countryName = await this.countryOptions.locator("button").nth(i).textContent();
            if (countryName === " India") {
                await this.countryOptions.locator("button").nth(i).click();
                break;
            }
        }

        await this.placeOrder.click();
    }
}

module.exports = { PlaceOrder };