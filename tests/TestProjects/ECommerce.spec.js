
const { test } = require('@playwright/test');
const {POManager} =  require('../../TestProjectUtils/POManager.js');


const userName = "Onkar V Dabhole";
const userEmailId = "onkar.dabhole918@gmail.com";
const userPassword = "Dummy@123";
const desiredProduct = "Pure Cotton Neon Green Tshirt";
const feedbackText = "It was nice experince while interacting with your Ecommerce Application.";

const cardNumber = "2025 6789 4589 9018";
const cvvNum = "123";
const cardExpiry = "11/2027";

const testApplnUrl = "https://automationexercise.com/";


let loginPage;
let productSearchPage;
let cartPage;
let placeOrderPage;
let paymentPage;
let orderConfirPage;

let productTitle;
let poManager;

test.beforeEach(async ({ page }) => {

    poManager = new POManager(page);
    
    loginPage = poManager.getLoginPage();
    productSearchPage = poManager.getProductSearchPage();
    cartPage = poManager.getCartPage();
    placeOrderPage = poManager.getPlaceOrderPage();
    paymentPage = poManager.getPaymentPage();
    orderConfirPage = poManager.getOrderConfirmationPage();
}

)

test('E2E Functional Test - ECommerce Web UI', async ({ page }) => {

    await loginPage.doLogin(userEmailId, userPassword, testApplnUrl, userName);
    productTitle = await productSearchPage.searchProduct(desiredProduct);
    //await cartPage.removeProductFromCart(productTitle);
    await cartPage.checkOutProduct(productTitle);
    await placeOrderPage.placeOrder(productTitle, feedbackText);
    await paymentPage.payAndPlaceOrder(userName, cardNumber, cvvNum, cardExpiry);
    await orderConfirPage.orderConfirmationMessages();
    await orderConfirPage.downloadInvoice();        
    await loginPage.validateContactUS(userName, userEmailId);
    await loginPage.doLogOut();         
    

}

)

test.skip('Validate user - Exits or NOT Exist', async ({ page }) => {

    await loginPage.signUp(userEmailId, userPassword, testApplnUrl, userName);
})

test.skip('Validate Logout functionality', async()=> {

    await loginPage.validateLogOut(userEmailId, userPassword, testApplnUrl, userName);
    
})