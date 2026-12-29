import {test,expect} from '@playwright/test';

test('To create screenshot folers',async({page})=>{
        // Step 1: Navigate to application
    await page.goto('https://demo.playwright.dev/todomvc/');

    await expect(page).toHaveScreenshot(['ChildFolder1/ChildFolder2','VisualTestingChildFolder1.png'],{
        threshold:0.2,
        maxDiffPixels: 100,
        scale: 'css',
        timeout: 10000,
        caret: 'hide',
        animations: 'disabled',
        fullPage: true

    });

})