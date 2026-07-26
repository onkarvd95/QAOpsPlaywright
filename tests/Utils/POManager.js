
const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const { CheckoutPage } = require('./CheckoutPage');
const { PlaceOrder } = require('./PlaceOrder');
const { OrderConfirPage } = require('./OrderConfirPage');
const { OrderHistoryPage } = require('./OrderHistoryPage');

class POManager {

    constructor(page) {

        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.checkoutPage = new CheckoutPage(page)
        this.placeOrder = new PlaceOrder(page);
        this.orderConfirPage = new OrderConfirPage(page);
        this.orderHistoryPage = new OrderHistoryPage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCheckoutPage() {
        return this.checkoutPage;
    }

    getPlaceOrder() {
        return this.placeOrder;
    }

    getOrderConfirPage() {
        return this.orderConfirPage;
    }

    getOrderHistoryPage() {
        return this.orderHistoryPage;
    }
}

module.exports = { POManager };