

const { test, expect, request } = require('@playwright/test');
const { brotliDecompressSync } = require('node:zlib');
const six_events_reponse = {
        data: [
            { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
            { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
            { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
            { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
            { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
            { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
        ],
        pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
    };
let response;

test('Create and book an seat for the event created', async ({ page }) => {
    //inputs to be provided during the entire test case execution
    const myEmailId = "onkar.dabhole918@gmail.com";
    const myPwd = "Dummy@123";
    const myEventId = "CWC-2028";
    const myPhoneNumber = "+91-8208027648";
    

    //launch a browser and login to your account
    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder("you@email.com").fill(myEmailId);
    await page.getByPlaceholder("••••••").fill(myPwd);
    await page.getByRole("button", { name: 'Sign In' }).click();

    //inside profile account

    page.route("https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12", async route => 
        {

    response = await page.request.fetch(route.request());
    let body = JSON.stringify(six_events_reponse);

    route.fulfill({
        response,
        body
    }
)
   } 
)

   page.on('request', request => console.log(request.url()));
   page.on('response', response => console.log(response.url(), response.status()));
    
    await page.locator(".max-w-7xl").last().waitFor({ state: "visible" });
    await page.locator("#nav-events").click();

   
    expect (await page.getByText('Your sandbox holds up to 9')).toBeVisible();
    await expect(page.getByRole('main')).toContainText('Your sandbox holds up to 9 bookings and you can create up to 6 custom events. When either limit is reached, the oldest entry is automatically replaced.');


}

)