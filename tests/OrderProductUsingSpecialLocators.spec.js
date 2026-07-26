
const{test} = require('@playwright/test');

test('Order product using special methods', async({page}) =>
{
    const myEmailId = "onkar.dabhole918@gmail.com";
    const myPassword = "Dummy@123";
    const desiredProduct = "ZARA COAT 3";

    //login 

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    await page.getByPlaceholder("email@example.com").fill(myEmailId);
    await page.getByPlaceholder("enter your passsword").fill(myPassword);
    await page.getByRole("button",{name:'Login'}).click();

    //select product and add in card with some basic assertions

    await page.locator("div").last().waitFor();
    console.log(await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).textContent());
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).isVisible();

    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:'Add to Cart'}).click();    
    
    //visit Cart section and checkout the product added in cart
    await page.locator("[routerlink='/dashboard/cart']").waitFor();
    await page.locator("li").getByRole("button",{name:'Cart'}).click();

    await page.locator("li div").last().waitFor();
    await page.getByText("ZARA COAT 3").isVisible();
    await page.getByRole("button",{name:'Checkout'}).click();

    //credit card details page to
    await page.locator(".form__cc").waitFor();
    //await page.getByRole("textbox",{name:'Credit Card Number'}).fill("");
    //await page.getByRole("textbox",{name:'Credit Card Number'}).fill("5045 6789 1040");
    await page.locator(".text-validated").nth(0).fill("");
    await page.locator(".text-validated").nth(0).fill("5045 6789 1040");
    await page.locator("[class='input ddl']").nth(0).selectOption("03");
    await page.locator("[class='input ddl']").nth(1).selectOption("20");
    await page.locator("[class='input txt']").nth(0).fill("469");
    await page.locator("[class='input txt']").nth(1).fill("ONKAR V DABHOLE");
    await page.locator("[name='coupon']").fill("rahulshettyacademy");
    await page.getByRole("button",{name:'Apply Coupon'}).click();

    await page.locator(".form__cc").waitFor();
    await page.getByPlaceholder("Select Country").click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind",{delay:200});
    await page.getByRole("button",{name:'India'}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    let orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    /*
    let temp = orderId.slice(3);
    let temp2 = temp.split('').reverse().join('');
    let temp3 = temp2.split(3)
    let actualOrderId = temp3.split('').reverse().join('');
    console.log(actualOrderId);*/

    //orders page to get the order id
    await page.locator("[routerlink='/dashboard/myorders']").nth(0).waitFor();
    await page.locator("li").getByRole("button",{name:'ORDERS'}).click();

    await page.locator("tbody").waitFor();

}

);