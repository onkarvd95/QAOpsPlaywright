

const {test,expect} = require('@playwright/test');

test('Create and book an seat for the event created', async({page}) =>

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
        await page.locator(".max-w-7xl").last().waitFor({state:"visible"});
        await page.locator("#nav-events").click();
        //await page.getByTestId('nav-events').click();

        //after clicking Event tab 
        await page.locator(".object-cover").last().waitFor({state:"visible"});
        await page.getByRole("button",{name:'Add New Event'}).click();
        
        //create new event
        await page.locator("input").nth(0).waitFor({state:"visible"});
        await page.getByPlaceholder("Event title").fill(myEventId);
        await page.getByPlaceholder("Describe the event…").fill("After every 4 years, all national cricket teams along with associated nation plays for world championship");
        await page.getByLabel("Category").selectOption("Sports");
        await page.getByPlaceholder("Venue name & address").fill("The Iconic Wankhede Stadium, Mumbai");
        //await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2028-10-30T01:10');
        //await page.getByText('Event Date & Time*').click();
        await page.getByRole("textbox",{name:'Event Date & Time*'}).fill('2028-11-05T13:30');
        await page.getByPlaceholder("e.g. 500").fill("1000");
        await page.getByPlaceholder("e.g. Bangalore").fill("Mumbai");
        await page.getByPlaceholder("0.00").fill("2500");
        await page.getByPlaceholder("https://…").fill("https://www.crictotal.com/grounds/gifs/00097.jpg");
        await page.getByRole("button",{name:'+ Add Event'}).click();
        
        await expect(page.getByText('Event created!')).toBeVisible();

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
        console.log(await expect(Number(seatsLeft)).toEqual(Number(totAvailableSeats-1)));
        

    }

)