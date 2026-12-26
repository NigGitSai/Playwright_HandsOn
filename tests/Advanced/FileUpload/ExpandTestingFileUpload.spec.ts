import { test, expect } from '@playwright/test';
import path from 'path';
let filePath: string ='';
test.beforeAll('configure filePath',async({})=>{
    filePath = path.join(process.cwd(),'testdata','login-results.txt');
}) 

test('File upload in Expand testing website',async({page})=>{
    await page.goto('https://practice.expandtesting.com/upload');
    const chooseFile = page.locator("#fileInput").first();
    
    await chooseFile.setInputFiles(filePath);
        const uploadFile = page.locator("#fileSubmit").first();
        await uploadFile.click();
    await expect(page.getByRole('heading',{level:1}).first()).toHaveText('File Uploaded!');
    await expect(page.locator('#uploaded-files')).toContainText('login-results.txt');
})

test('Expand testing file upload using File chooser',async({page})=>{
    await page.goto('https://practice.expandtesting.com/upload');
    const chooseFile = page.locator("#fileInput").first();
    const fileChooserPromise = page.waitForEvent('filechooser');
    await chooseFile.click();
   const fileChooser = await fileChooserPromise;
   await fileChooser.setFiles(filePath);
   const uploadFile = page.locator("#fileSubmit").first();
       
     await uploadFile.click();
    await expect(page.getByRole('heading',{level:1}).first()).toHaveText('File Uploaded!');
    await expect(page.locator('#uploaded-files')).toContainText('login-results.txt');

})