import { test, expect } from '@playwright/test';

test('Select option from custom dropdown', async ({ page }) => {
    await page.goto("https://www.tutorialspoint.com/selenium/practice/select-menu.php");

    const multiSelectDropdown = page.locator("#demo-multiple-select-input");
    await multiSelectDropdown.evaluate(ele => { (ele as HTMLElement).click(); });

    await page.getByRole('option', { name: 'Health & Beauty' }).click();
    await page.getByRole('option', { name: 'Electronics & Computers' }).click();

    await multiSelectDropdown.evaluate(ele => { (ele as HTMLElement).click(); });


    const selectedOptions = page.locator('.mbsc-textfield-tag-text mbsc-ios');
    console.log(await selectedOptions.allInnerTexts());
})