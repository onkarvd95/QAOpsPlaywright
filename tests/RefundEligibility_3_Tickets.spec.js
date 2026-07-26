

const {test,expect} = require('@playwright/test');

test('Check refund eligibility for group booking (3 person)', async({page}) =>

    {
        //inputs to be provided during the entire test case execution
        const myEmailId = "onkar.dabhole918@gmail.com";
        const myPwd = "Dummy@123";
        const myEventId = "CWC-2028";
        const myPhoneNumber = "+91-8208027648";

        //launch a browser and login to your account
        await page.goto("https://eventhub.rahulshettyacademy.com");
        await page.getByPlaceholder("you@email.com").fill(myEmailId);
        await page.getByPlaceholder("••••••").fill(myPwd);
        await page.getByRole("button",{name:'Sign In'}).click();

        //inside profile account
        await page.locator("#event-card").first().waitFor({state:"visible"});
        await expect (await page.locator("#event-card").first()).toBeVisible();
        //await page.pause();

        await page.locator("#event-card").first().getByTestId("book-now-btn").click();
        await page.locator("form").waitFor({state:'visible'});
        await expect(await page.locator("#ticket-count").textContent()).toEqual("1");
        await page.locator("form").locator("[type = 'button']").filter({hasText:"+"}).click();
        await page.locator("form").locator("[type = 'button']").filter({hasText:"+"}).click();
        await expect(await page.locator("#ticket-count").textContent()).toEqual("3");

        if (await expect(await page.locator("#ticket-count").textContent()).toEqual("3")) {
            console.log("User selected 3 tickets for booking");
        }

        //fill up booking form
        await page.getByPlaceholder("Your full name").fill("Onkar Dabhole");
        await page.getByPlaceholder("you@email.com").fill(myEmailId);
        await page.getByPlaceholder("+91 98765 43210").fill(myPhoneNumber);
        await page.getByRole("button",{name:'Confirm Booking'}).click();    

        await page.locator("div .text-gray-500").first().waitFor({state:"visible"});
        await page.getByText("Booking Confirmed!").isVisible();
        await page.getByText("Your tickets are reserved.").isVisible();
        await page.locator(".booking-ref").isVisible();
        const bookingRef  = await page.locator(".booking-ref").textContent();
        console.log(bookingRef);
        const firstLetterBookingRef = bookingRef.slice(0,1);
        console.log("First letter of Booking ref is "+firstLetterBookingRef);
        await page.getByRole("button",{name:'View My Bookings'}).click();


        await page.getByTestId("booking-card").first().waitFor({state:"visible"});
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
        await expect(await page.getByTestId("booking-card").filter({hasText:bookingRef})).toBeVisible();
        const eventName = await page.getByTestId("booking-card").filter({hasText:bookingRef}).locator(".text-base").textContent();
        const eventInitial = eventName.slice(0,1);
        console.log("First letter of event name is " + eventInitial);
        await expect (firstLetterBookingRef).toEqual(eventInitial);

        await page.getByTestId("booking-card").filter({hasText:bookingRef}).getByRole("button",{name:"View Details"}).click();

        await page.locator(".space-y-4").waitFor({state:"visible"});
        await page.locator(".space-y-4").isVisible();
        await page.getByTestId("check-refund-btn").click();
        await expect (await page.getByTestId("refund-spinner")).toBeVisible();
        await page.locator("#refund-result").waitFor({state:"visible"});
        await expect (await page.getByTestId("refund-spinner").isVisible()).toBeFalsy();
        expect(await page.locator("#refund-result")).toBeVisible();
        const refundTxt = await page.locator("#refund-result").textContent();
        console.log("Original Text : " + refundTxt);
        await expect(refundTxt).toEqual("Not eligible for refund. Group bookings (3 tickets) are non-refundable.");

    }

)