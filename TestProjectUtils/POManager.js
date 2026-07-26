const { CartPage } = require("./CartPage");
const { LoginPage } = require("./LoginPage");
const { OrderConfirmationPage } = require("./OrderConfirmationPage");
const { PaymentPage } = require("./PaymentPage");
const { PlaceOrderPage } = require("./PlaceOrderPage");
const { ProductSearchPage } = require("./ProductSearchPage");

class POManager {

    constructor(page) {

        this.page = page;
        this.loginPage = new LoginPage(page);
        this.productSearchPage = new ProductSearchPage(page);
        this.cartPage = new CartPage(page)
        this.paymentPage = new PaymentPage(page);
        this.placeOrderPage = new PlaceOrderPage(page);
        this.orderConfirmationPage = new OrderConfirmationPage(page);
    }

    getLoginPage() {

        return this.loginPage;
    }

    getProductSearchPage() {

        return this.productSearchPage;
    }

    getCartPage() {

        return this.cartPage;
    }

    
    getPaymentPage() {

        return this.paymentPage;
    }

    getPlaceOrderPage() {

        return this.placeOrderPage;
    }

    getOrderConfirmationPage() {
        
        return this.orderConfirmationPage;
    }

}

module.exports = {POManager};