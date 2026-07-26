
const {test, expect} = require('@playwright/test');

test('Order a product', async({browser,page}) =>

{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    
    // product which needs to be order (user input)

    const desiredProduct = "ZARA COAT 3";
    const myEmailId = "onkar.dabhole918@gmail.com";
    //capturing the webelements of login page

    const userName = page.locator("#userEmail");
    const passWord = page.locator("#userPassword");
    const logIn = page.locator("#login");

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


    //login to e-commerce portal with registered profile

    await userName.fill(myEmailId);
    await passWord.fill("Dummy@123");
    await logIn.click();

    // scan all the items available for sale & search product which user need to order
    await page.waitForLoadState("networkidle");
    const titles = await productTitles.allTextContents();
    const totalProducts = await productTitles.count();
    //console.log(titles);
    //console.log(totalProducts);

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
    await page.waitForLoadState('networkidle');
    //await page.locator("di li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    console.log(bool);
    //await expect(bool).toBeTruthy();

    await chkoutBtn.locator("text = Checkout").click();
    await page.waitForLoadState('networkidle');
    console.log(await chkoutTtl.textContent());
    const bool_1 = await chkoutTtl.isVisible();
    await expect(bool_1).toBeTruthy();

    //payment gateway / enter credit card details, expiry cvv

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
            await page.locator("[class *= 'btn-primary']").nth(i).click();
            break;
        }
    }

    
    await page.locator(".email-wrapper").waitFor();
    await expect(thankyouOrderDetails).toHaveText("Thank you for Shopping With Us");
    await expect(await orderIdThankyouPage.textContent()).toBeTruthy();

    await page.pause();

}

)