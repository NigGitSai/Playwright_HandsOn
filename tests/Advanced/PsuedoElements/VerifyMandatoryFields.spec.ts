import {test,expect, Locator} from '@playwright/test';

test('Verify Psuedo element',async({page})=>{
    await page.goto('https://play1.automationcamp.ir/advanced.html');
    const startLabel = await page.locator(".star-rating").first();

   const starRating = await startLabel.evaluate((el)=>{
        return window.getComputedStyle(el,'::after').getPropertyValue('content')
    });
    console.log(starRating)

})
