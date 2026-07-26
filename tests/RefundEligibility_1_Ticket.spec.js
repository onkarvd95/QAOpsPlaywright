

const {test,expect} = require('@playwright/test');

test('Check refund eligibility', async({page}) =>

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
        await expect(refundTxt).toEqual("Eligible for refund. Single-ticket bookings qualify for a full refund.");



        //await page.getByTestId("booking-card").filter({hasText:bookingRef}).getByText(myEventId);
        //expect(await page.getByTestId("booking-card").filter({hasText:bookingRef}).getByText(myEventId)).toBeVisible();
        
        /*
        //going back to events tab to book a seat for the event
        await page.locator("#nav-events").click();
        await page.locator(".object-cover").first().waitFor({state:"visible"});

        console.log(await page.locator("#event-card").filter({hasText:myEventId}).isVisible());
        //await expect(await page.locator(".event-card").filter({hasText:myEventId}).isVisible()).toBeTruthy();
        //onsole.log(await page.locator(".event-card").getByText(myEventId).textContent());
        console.log(await page.locator("#event-card").locator("div .border-gray-100 .text-emerald-600").last().textContent());
        const seatTxt = await page.locator("#event-card").locator("div .border-gray-100 .text-emerald-600").last().textContent();
        const totAvailableSeats = seatTxt.slice(0,seatTxt.indexOf(" "));
        console.log(totAvailableSeats);
        
        //click on 'Book Now' button to book a seat
        await page.locator("#event-card").filter({hasText:myEventId}).getByTestId('book-now-btn').click();
        //await page.getByRole('article').filter({ hasText: myEventId }).getByTestId('book-now-btn').click();
        await page.locator("form").waitFor({state:'visible'});
        console.log(await page.locator("#ticket-count").textContent());
        expect(await page.locator("#ticket-count").textContent()).toEqual("1");

        //fill booking form

        //await page.getByPlaceholder("Your full name").fill(slice(0,myEmailId.indexOf("@")));
        const myName = myEmailId.slice(0,myEmailId.indexOf("@"));
        //console.log(myName);
        await page.getByPlaceholder("Your full name").fill(myName);
        await page.getByPlaceholder("you@email.com").fill(myEmailId);
        await page.getByPlaceholder("+91 98765 43210").fill(myPhoneNumber);
        await page.getByRole("button",{name:'Confirm Booking'}).click();

        await page.locator("div .text-gray-500").first().waitFor({state:"visible"});
        await page.getByText("Booking Confirmed!").isVisible();
        await page.getByText("Your tickets are reserved.").isVisible();
        await page.locator(".booking-ref").isVisible();
        const bookingRef  = await page.locator(".booking-ref").textContent();
        console.log(bookingRef);
        await page.getByRole("button",{name:'View My Bookings'}).click();


        await page.getByTestId("booking-card").first().waitFor({state:"visible"});
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
        await expect(await page.getByTestId("booking-card").filter({hasText:bookingRef})).toBeVisible();
        await page.getByTestId("booking-card").filter({hasText:bookingRef}).getByText(myEventId);
        expect(await page.getByTestId("booking-card").filter({hasText:bookingRef}).getByText(myEventId)).toBeVisible();

        await page.locator("#nav-events").click();
        await page.locator(".object-cover").first().waitFor({state:"visible"});
        await expect(await page.locator("[href*='events']").filter({hasText:myEventId})).toBeVisible();
        const updatedSeatText = await page.locator("#event-card").locator("div .border-gray-100 .text-emerald-600").last().textContent();
        let seatsLeft = updatedSeatText.slice(0,updatedSeatText.indexOf(" "));
        console.log(seatsLeft);
        await expect(seatsLeft).toEqual(totAvailableSeats-1);
        console.log(await expect(Number(seatsLeft)).toEqual(Number(totAvailableSeats-1)));*/
        

    }

)