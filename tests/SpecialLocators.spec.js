


const{test, expect} = require('@playwright/test');

test('Playwright special locators Test', async({page}) =>
    {

        await page.goto("https://rahulshettyacademy.com/angularpractice/");
        await page.getByLabel("Check me out if you Love IceCreams!").click();
        await page.getByLabel("Employed").check();
        await page.getByLabel("Gender").selectOption("Female");

        //await page.pause();

        await page.getByPlaceholder("Password").fill("Onkar123");
        await page.getByRole("button",{name:'Submit'}).click();
        await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
        await page.getByRole("link",{name:'Shop'}).click();
        await page.locator(".col-lg-9").waitFor();
        await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button",{name:'Add'}).click();
    }

);