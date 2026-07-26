
const {test, expect, request} = require('@playwright/test');
const { log } = require('node:console');
const credentials = {userEmail: "onkar.dabhole918@gmail.com", userPassword: "Dummy@123"};
const placeOrderPlayload = {orders: [{country: "Australia", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let tokenValue;
let apiOrderId;

test.beforeAll('WebAPITesting-Smart way', async() =>
    
    {

        // follow the sequence - 
        // 1. post details & get the response of .post method
        // 2. get json resposne and store in var 
        // 3. get the token from the json response captured in step-2
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:credentials});
    await expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJSON = await loginResponse.json();
     tokenValue = loginResponseJSON.token;
    console.log(tokenValue);

    //get the API logic of place order

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {data:placeOrderPlayload,
        headers:{
            'authorization':tokenValue,
            'content-type':'application/json',
        }

        });

    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    apiOrderId = orderResponseJson.orders[0];
    console.log(apiOrderId);


    
    }

);

test('Run test after logging in', async({page}) =>

    {
        await page.addInitScript(value => {

                window.localStorage.setItem('token',value)
            }, tokenValue);

    

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    const desiredProduct = "ZARA COAT 3";
    const myEmailId = "onkar.dabhole918@gmail.com";

    const productTitles = page.locator(".card-body");
    const cartButton = page.locator("[routerlink = '/dashboard/cart']");
    const chkoutBtn = page.locator("[class *= 'btn-primary']");
    const chkoutTtl = page.locator("[class='item__title']");

    const creditCrdTxtBox = page.locator("[value= '4542 9931 9292 2293']");
    const expiryDate = page.locator("[class='input ddl']");
    const cvvandName = page.locator("[class = 'input txt']");
    const coupon = page.locator("[name='coupon']");
    const applycoupon = page.locator("[type='submit']");
    const succCoupnText = page.locator("[style='color: green;']");
    const shippingEmail = page.locator("[class*='ng-untouched']");

    const uneditedEmail = page.locator(".user__name [type='text']");
    const placeOrder = page.locator("text = Place Order ");

    const thankyouText = page.locator(".hero-primary");
    const orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    const ordersButton = page.locator("[routerlink='/dashboard/myorders']");

    const traceOrderIdCol = page.locator("[scope='row']");
    const thankyouOrderDetails = page.locator(".email-preheader .tagline");
    const orderIdThankyouPage = page.locator(".col-text");

    const titles = await productTitles.allTextContents();
    const totalProducts = await productTitles.count();

    await ordersButton.nth(0).click();

    await page.locator("tbody").waitFor();

    const totOrders = await traceOrderIdCol.count();
    console.log(totOrders);
    for (let i=0; i < totOrders; ++i) {
        const getOrderId = await traceOrderIdCol.nth(i).textContent();
        console.log(getOrderId);
        if(apiOrderId === getOrderId) {
            await page.locator("[class *= 'btn-primary']").nth(i).click();
            break;
        }
    }

    
    await page.locator(".email-wrapper").waitFor();
    await expect(thankyouOrderDetails).toHaveText("Thank you for Shopping With Us");
    await expect(await orderIdThankyouPage.textContent()).toBeTruthy();
    

}

);
