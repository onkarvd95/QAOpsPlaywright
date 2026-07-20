
const{test,expect} = require('@playwright/test');

test('Event listerns, Jav popups, Frame Handling', async({page}) =>

    {
        //await page.goto("https://rahulshettyacademy.com/");
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        

        //await page.goBack();
        //await page.goForward();

        await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
        await page.locator("#hide-textbox").click();
        await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();

        //await page.pause();

        page.on('dialog', dialog => dialog.accept());
        await page.locator("#confirmbtn").click();

        const framePage = page.frameLocator("#courses-iframe");
        await framePage.locator(".main-menu [href*='lifetime']:visible").click();
        await framePage.locator("div h2").first().waitFor({state:"visible"});
        const msg = await framePage.locator(".text h2").textContent();
        const totSubscriber = msg.split(" ")[1];
        console.log(totSubscriber);



    }

)