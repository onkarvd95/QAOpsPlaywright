
const {test, expect} = require('@playwright/test');
//const { sign } = require('node:crypto');

test('Section5-Dropdown, Radio Buttons & ChilWindow operating', async({page}) =>

    {
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        const userName = page.locator("#username");
        const passWord = page.locator("#password");
        const signIn = page.locator("#signInBtn");
        const dropDown = page.locator("select.form-control");
        const radioBtn = page.locator(".checkmark");
        const okBtn = page.locator("#okayBtn");

        const chkbx = page.locator("#terms");
        const blinkingTxt = page.locator("[href*='documents-request']");

        await userName.fill("rahulshettyacademy");
        await passWord.fill("Learning@830$3mK2");
        await dropDown.selectOption("consult");
        await radioBtn.nth(1).click();
        await okBtn.click();

        //Assertions on drowpdown & radio buttons

        console.log(await radioBtn.nth(1).isChecked());
        expect(await radioBtn.nth(1)).toBeChecked();
        
        await chkbx.click();
        console.log(await chkbx.isChecked()); // isChecked method return boolean value - TRUE or FALSE
        await chkbx.uncheck();
        console.log(await chkbx.isChecked());
        await expect(await chkbx.isChecked()).toBeFalsy();

        // assertion on blikning text

        console.log(await expect(blinkingTxt).toHaveAttribute("class","blinkingText"));


        // await page.pause();
        


    }

)

test.only ('Test case to access child page', async({browser}) =>

    {
        const context = await browser.newContext();
        const page = await context.newPage();

        const userName = page.locator("#username");
        const blinkingTxt = page.locator("[href*='documents-request']");
    

        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        // to open a child page

        const [childPage] = await Promise.all (
              [
            context.waitForEvent('page'),
            blinkingTxt.click(),
              ]
        )
      
         const emailLineLocator = childPage.locator(".red");
         const emailLine = await emailLineLocator.textContent();
         console.log(emailLine);

         const arrayText = await emailLine.split("@");
         console.log(arrayText);
         const domain = await arrayText[1].split(" ");
         console.log(domain);

         await userName.fill(domain[0]);
         console.log(await userName.inputValue());
         //await page.pause();

    }
)