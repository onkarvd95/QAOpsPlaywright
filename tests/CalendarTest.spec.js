
const{test, expect} = require('@playwright/test');

test('Calendar access test', async({page}) =>

    {
        const month = "10";
        const date = "22";
        const year = "2026";
        const expectedList = [month,date,year];

        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
        await page.locator(".react-date-picker__wrapper").click();
        await page.locator(".react-calendar__navigation__label").click();
        await page.locator(".react-calendar__navigation__label").click();
        await page.getByText(year).click();
        await page.locator(".react-calendar__tile").nth(Number(month)-1).click();
        await page.locator("//abbr[text()='"+date+"']").click();
        
        const dom_month = await page.locator(".react-date-picker__inputGroup__input").nth(0).getAttribute("value");
        console.log(dom_month);
        await expect(dom_month).toEqual(month);
        const dom_date = await page.locator(".react-date-picker__inputGroup__input").nth(1).getAttribute("value");
        console.log(dom_date);
        await expect(dom_date).toEqual(date);
        const dom_year = await page.locator(".react-date-picker__inputGroup__input").nth(2).getAttribute("value");
        console.log(dom_year); 
        await expect(dom_year).toEqual(year);



        const inputs =  page.locator('.react-date-picker__inputGroup__input')
 
        for(let i =0; i<expectedList.length;i++)
        {
        const value = await inputs.nth(i).inputValue(); 
        await expect(value).toEqual(expectedList[i]);
 
    }

}


);