

const {test, expect} = require('@playwright/test');

//import { test, expect } from '@playwright/test';

test('First playwright test', async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    // to abort any request which taking lot of time to run the test case
    // await page.route('**/*.{jpg,png,jpeg}', route=>route.abort());
    
    // to print all requets response encountered during web application interaction
    page.on('request',request => console.log(request.url()));
    page.on('response',response => console.log(response.url(), response.status()));

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    
    // CSS selector to locate the webelements on login page
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    //console.log(await page.locator("[style*='block']").textContent());

    // await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    // npx playwright test tests/ClientApp.spec.js  -- command to run this test

}
);


test('Second playwright test', async({browser,page}) =>
    {

        await page.goto("https://www.google.com/");
        console.log (await page.title());
        await expect(page).toHaveTitle("Google")

    }
);

test('Third playwright test', async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("#username");
    const passWord = page.locator("#password");
    const signIn = page.locator("#signInBtn");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    
    // CSS selector to locate the webelements on login page
    await userName.fill("onkarVd");
    await passWord.fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
     await expect(page.locator("[style*='block']")).toContainText("Incorrect");

     //reset the username once again and fill correct username again

     await userName.fill("");
     await userName.fill("rahulshettyacademy");
     await signIn.click();

     console.log(await page.title());

     // find the 1st product listed on site
     console.log(await page.locator(".card-body a").first().textContent());   
     console.log(await page.locator(".card-body a").nth(1).textContent());
     console.log(await page.locator(".card-body a").nth(2).textContent());
     console.log(await page.locator(".card-body a").last().textContent());

}
);

test('Site 2 login test', async({browser}) =>
    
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
