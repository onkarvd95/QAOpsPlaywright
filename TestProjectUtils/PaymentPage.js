const {expect} = require('@playwright/test');

class PaymentPage {

    constructor(page) {

        this.page = page;
        this.nameOnCard = page.locator("input[name = 'name_on_card']");
        this.cardNumber = page.locator("input[name = 'card_number']");
        this.cvv = page.getByPlaceholder("ex. 311");
        this.expiryMonth = page.getByPlaceholder("MM");
        this.expiryYear = page.getByPlaceholder("YYYY");
    }

    async addPaymentDetails(userName, cardNumber, cvvNum, cardExpiry) {

        let fullName = userName.toUpperCase();
        let expiryDetails = cardExpiry.split("/");

        await this.nameOnCard.fill(fullName);
        await this.cardNumber.fill(cardNumber);
        await this.cvv.fill(cvvNum);
        await this.expiryMonth.fill(expiryDetails[0]);
        await this.expiryYear.fill(expiryDetails[1]);
    }

    async payAndPlaceOrder(userName, cardNumber, cvvNum, cardExpiry) {

        await this.addPaymentDetails(userName, cardNumber, cvvNum, cardExpiry);
        await this.page.getByRole("button",{name:'Pay and Confirm Order', exact : true}).click();
        await this.page.locator("div[class='row']").first().waitFor({state:"visible"});
    }


}

module.exports = {PaymentPage};