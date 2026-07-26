

const {test, expect} = require('@playwright/test');
const path = require('node:path');

let cookiesContext;
let placeOrderPageUrl;
let myEmailId;

test.beforeAll('Login and store the session cookies in .json file', async({browser}) =>

    {

        const context = await browser.newContext();
        const page = await context.newPage();

        myEmailId = "onkar.dabhole918@gmail.com";
        const userName = page.locator("#userEmail");
        const passWord = page.locator("#userPassword");
        const logIn = page.locator("#login");
        
        let cookies;
        //login to e-commerce portal with registered profile

        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await userName.fill(myEmailId);
        await passWord.fill("Dummy@123");
        await logIn.click();
        await page.waitForLoadState("networkidle");
        await context.storageState({path:'state.json'});


        //open a new browser by injecting the cookies catched in login test
        
        cookiesContext = await browser.newContext({storageState:'state.json'});

}


)

test('Test only Add to Cart flow', async()=>
    
    {

        const desiredProduct = "ZARA COAT 3";
        const page_1 = await cookiesContext.newPage();

        const productTitles = page_1.locator(".card-body");
        const cartButton = page_1.locator("[routerlink = '/dashboard/cart']");

        
        await page_1.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

        await page_1.waitForLoadState("networkidle");

        const titles = await productTitles.allTextContents();
        const totalProducts = await productTitles.count();
        
    

        for (let i=0; i < totalProducts; ++i) {

            const prodName = await productTitles.nth(i).locator("b").textContent();
            //console.log(prodName);
            if (prodName === desiredProduct ) {
                //console.log(prodName);
                await productTitles.nth(i).locator("text =  Add To Cart").click();
                break;
        }

    }

    await cartButton.click();
    await page_1.waitForLoadState('networkidle');
}

)

test('Test - Checkout function using cookies', async() =>
    // this test is depndent on previous step if you do not run previous step 
    // then you wont able to find a product in cart to checkout.
    {  
        const page = await cookiesContext.newPage();
        const chkoutBtn = page.locator("[class *= 'btn-primary']");
        const chkoutTtl = page.locator("[class='item__title']");
        
        await page.goto("https://rahulshettyacademy.com/client/#/dashboard/cart");
        await chkoutBtn.last().waitFor({state:"visible"});

        await chkoutBtn.locator("text = Checkout").click();
        await page.waitForLoadState('networkidle');
        placeOrderPageUrl = await page.url();
        console.log(placeOrderPageUrl);
}

)

test('Test - Place order & find order on orders page, click on view button', async()=>

{
    const page = await cookiesContext.newPage();
    await page.goto(placeOrderPageUrl);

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
    

    await page.waitForLoadState('networkidle');
    await creditCrdTxtBox.fill("");
    await creditCrdTxtBox.fill("5019 9045 1234");
    console.log(await creditCrdTxtBox.inputValue());

    //await page.waitForLoadState('networkidle');
    await expiryDate.nth(0).selectOption("11");
    await expiryDate.nth(1).selectOption("30");
    await cvvandName.nth(0).fill("479");
    await cvvandName.nth(0).inputValue();
    await cvvandName.nth(1).fill("ONKAR V DABHOLE");
    await cvvandName.nth(1).inputValue();
    await coupon.fill("rahulshettyacademy");
    await applycoupon.click();
    
    await page.waitForLoadState('networkidle');
    await page.locator("div p").first().waitFor();
    
    await expect(uneditedEmail.nth(0)).toHaveText(myEmailId); //assertion

    const selectCountry = page.locator("[placeholder*='Country']");
    const countryOptions = page.locator(".ta-results");

    await selectCountry.click();
    await selectCountry.pressSequentially("Ind",{delay:200});
    await countryOptions.waitFor();
    const options = await countryOptions.locator("button").count();
    //console.log(await countryOptions.locator("button").count());

    for (let i=0; i < options; ++i) {
        const countryName = await countryOptions.locator("button").nth(i).textContent();
        if (countryName === " India") {
            await countryOptions.locator("button").nth(i).click();
            break;
        }
    }

    
    await placeOrder.click();
    await expect(thankyouText).toHaveText(" Thankyou for the order. ");
    //await page.pause();


    const orderNum = await orderId.textContent();
    console.log(orderNum);

    await ordersButton.nth(0).click();

    await page.locator("tbody").waitFor();

    const totOrders = await traceOrderIdCol.count();
    console.log(totOrders);
    for (let i=0; i < totOrders; ++i) {
        const getOrderId = await traceOrderIdCol.nth(i).textContent();
        console.log(getOrderId);
        if(orderNum.includes(getOrderId)) {
            console.log("inside if block");
            await page.locator("[class *= 'btn-primary']").nth(i).click();
            console.log("View button clicked successfully");
            break;
        }
    }

    
    await page.locator(".email-wrapper").waitFor();
    await expect(thankyouOrderDetails).toHaveText("Thank you for Shopping With Us");
    await expect(await orderIdThankyouPage.textContent()).toBeTruthy();
}
)

test.skip('Order a product using session cookies', async({page}) =>

{

    
    const desiredProduct = "ZARA COAT 3";
    const productTitles = page.locator(".card-body");
    const cartButton = page.locator("[routerlink = '/dashboard/cart']");
    

    
    


    const page_1 = await cookiesContext.newPage();
    await page_1.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    await page.pause();


    
    //await page.locator("di li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    console.log(bool);
    //await expect(bool).toBeTruthy();

    await chkoutBtn.locator("text = Checkout").click();
    await page.waitForLoadState('networkidle');
    console.log(await chkoutTtl.textContent());
    const bool_1 = await chkoutTtl.isVisible();
    await expect(bool_1).toBeTruthy();


    
    
    

    //await page.pause();

}

)