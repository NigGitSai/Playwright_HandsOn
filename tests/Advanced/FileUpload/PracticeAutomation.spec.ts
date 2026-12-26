import { test, expect } from '@playwright/test';
import path from 'path';

test.skip('File Upload in Practice-Automation website',async({page})=>{
const filePath = path.join(process.cwd(),"testdata","login-results.txt");

await page.goto("https://practice-automation.com/file-upload/");
await page.waitForTimeout(3000);
const uploadFile = page.locator("input[name='file-941']").first();

await uploadFile.setInputFiles(filePath);
await page.waitForTimeout(3000);
console.log(await uploadFile.evaluate((el: HTMLInputElement) => ({
    fileName: el.files?.[0]?.name,
    fileSize: el.files?.[0]?.size,
    fileCount: el.files?.length,
    value: el.value
})));
await expect(uploadFile).toHaveValue(/login-results\.txt/);
await page.locator("#upload-btn").click();
//await expect(page.locator('.wpcf7-response-output').first()).toHaveText('Thank you for your message. It has been sent.');
//console.log(await uploadFile.getAttribute('multiple'));
})

test('File Upload using file chooser in Practice-Automation website',async({page})=>{
const filePath = path.join(process.cwd(),"testdata","login-results.txt");

await page.goto("https://practice-automation.com/file-upload/");
await page.waitForTimeout(3000);
const uploadFile = page.locator("input[name='file-941']").first();
 const fileChooserPromise = page.waitForEvent('filechooser');
 await uploadFile.evaluate((element: HTMLInputElement)=> {element.click();});

const fileChooser = await fileChooserPromise;
await fileChooser.setFiles(filePath);
 await page.locator("#upload-btn").click();
await expect(page.locator('.wpcf7-response-output').first()).toHaveText('Thank you for your message. It has been sent.');
//console.log(await uploadFile.getAttribute('multiple'));
})