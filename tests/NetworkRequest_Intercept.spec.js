

const {test, expect} = require('@playwright/test');
const { url } = require('node:inspector');

test('Security Test', async({browser}) =>
    // Check if you can access order which is not belongs to your account
    {

    const context = await browser.newContext();
    const page = await browser.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const userName = page.locator("#userEmail");
    const passWord = page.locator("#userPassword");  
    const logIn = page.locator("#login");

    await userName.fill("onkar.dabhole918@gmail.com");
    await passWord.fill("Dummy@123");
    await logIn.click();

    console.log(await page.title());
    await page.waitForLoadState('networkidle');
    await page.locator("[routerlink='/dashboard/myorders']").click();
    await page.locator("[routerlink='/dashboard/myorders']").waitFor({state:"visible"});

    // Request interceptor:

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", 
        route => route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a411ebf378febeacdd59a64'}))

    await page.locator("tbody tr").getByRole("button",{name:'View'}).first().click();
}

)