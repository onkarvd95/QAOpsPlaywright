

const { test, expect } = require('@playwright/test');
const { POManager } = require('./Utils/POManager');
const testdata = JSON.parse(JSON.stringify(require("./test_data/OrderProductTestData.json")));

for (let data of testdata) 
    
    {

    test(`Order a product - POM for ${data.desiredProduct}`, async ({page}) => {
        //create one object across all classes;

        const poManager = new POManager(page);

        //login to portal

        const loginPage = poManager.getLoginPage();
        await loginPage.openWebpage();
        await loginPage.doLogin(data.username, data.password);

        // find a product,  add to cart & navigate to cart section

        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(data.desiredProduct);
        await dashboardPage.navigateToCart();

        // Checkout the product 

        const checkoutPage = poManager.getCheckoutPage();
        await checkoutPage.checkoutProuct(data.desiredProduct);

        //fill the form and place the order 

        const placeOrder = poManager.getPlaceOrder();
        await placeOrder.validateProductDescription();
        await placeOrder.fillPaymentForm();
        await placeOrder.dynamicDropdownCountry(data.username);

        //order confirmation page

        const orderConfirPage = poManager.getOrderConfirPage();
        const orderNum = await orderConfirPage.confirmOrder();
        await orderConfirPage.naviagteToOrderHistory();

        //seach orderId on orderdetails page and click on view button
        const orderHistoryPage = poManager.getOrderHistoryPage();
        await orderHistoryPage.fetchOrderId(orderNum);


        //await page.pause();

    }

    )
}


