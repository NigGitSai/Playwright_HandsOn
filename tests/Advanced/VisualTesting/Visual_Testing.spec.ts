import { test, expect } from '@playwright/test';

test('Verify TodoMVC page visual appearance', async ({ page }) => {

    // Step 1: Navigate to application
    await page.goto('https://demo.playwright.dev/todomvc/');

    // Step 2: Verify page title
    await expect(page).toHaveTitle(/TodoMVC/);

    // Step 3: Verify main heading
    await expect(page.locator('h1')).toBeVisible();

    // Step 4: Perform visual comparison
    await expect(page).toHaveScreenshot('todo-homepage.png',{
        fullPage: true,
        animations: 'disabled',
        caret: 'hide',  
        scale: 'css',
        threshold: 0.2,
        maxDiffPixels: 100,
        timeout: 10000
        
    });
});