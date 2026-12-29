import {test,expect} from '@playwright/test';

test('Style Path example',async({page})=>{
    await page.goto('https://demoqa.com/forms');
    await expect(page).toHaveScreenshot("StylePathoption.png",{
        stylePath:'screenshot.css'
    })
})