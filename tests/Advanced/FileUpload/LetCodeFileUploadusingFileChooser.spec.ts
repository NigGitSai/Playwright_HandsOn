import { test, expect } from '@playwright/test';
import path from 'path';


test('Upload File in LetCode In ', async ({ page }) => {
    await page.goto("https://letcode.in/file");
    const filePath = path.join(process.cwd(), "testdata", "FormData.csv");

    const uploadFile = page.locator("#resume");

    const fileChooserPromise = page.waitForEvent('filechooser');

    await uploadFile.evaluate((ele: HTMLInputElement)=>{ele.click();});
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
    const fileUploaded = page.getByText('Selected File: ', { exact: false }).first();

    await expect(fileUploaded).toHaveText("Selected File: FormData.csv");
 
    console.log(`Can we upload multiple files ${fileChooser.isMultiple()}`)
})