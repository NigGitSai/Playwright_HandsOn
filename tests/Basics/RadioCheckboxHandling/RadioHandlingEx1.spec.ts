import {test,expect, mergeExpects} from '@playwright/test';

test('Tutorials Point Radio handling',async({page})=>{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/radio-button.php');

    const yesRadio = page.locator("//input[@value='igottwo']").first();

    await yesRadio.check();
    const isChecked  = await yesRadio.isChecked()

    console.log(`Is yes option selected ${isChecked}`);
    await expect(yesRadio).toBeChecked();
    await expect(page.locator('#check')).toContainText('You have checked Yes');

    const impressive = page.locator("//input[@value='igotthree']").first();
    await impressive.setChecked(true);

    await expect(impressive).toBeChecked();

    await expect(yesRadio).not.toBeChecked();

    const noRadio = page.locator("//input[@value='option3']").first();
    
    await expect(noRadio).toBeDisabled();
    const noRadioDisable = await noRadio.isDisabled();
    expect(noRadioDisable).toBeTruthy();
})