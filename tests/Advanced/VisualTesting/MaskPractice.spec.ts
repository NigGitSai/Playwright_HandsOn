import {test, expect} from '@playwright/test';

test('Mask Practice',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/tables');
    const dueColumn = page.locator("//table[@id='table1']//tr/td[4]");
    await expect(page).toHaveScreenshot('MaskEg.png',{
        maxDiffPixels:100,
        mask:[dueColumn]
    })


})