
const {test, expect} = require('@playwright/test');

test('Client App Test', async({browser}) =>
    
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
    //console.log(await page.locator(".card-body b").nth(0).textContent());
    console.log(await page.locator(".card-body b").allTextContents());
}

)