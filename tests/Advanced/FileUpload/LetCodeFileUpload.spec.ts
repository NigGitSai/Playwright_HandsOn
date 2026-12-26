import { test, expect } from '@playwright/test';
import path from 'path';

test('Upload File in LetCode In ',async({page})=>{
    await page.goto("https://letcode.in/file");
    const filePath = path.join(process.cwd(),"testdata","FormData.csv");

    const uploadFile = page.locator("#resume");
    await uploadFile.setInputFiles(filePath);
    const fileUploaded = page.getByText('Selected File: ',{exact: false}).first();
    await expect(fileUploaded).toHaveText("Selected File: FormData.csv");

    const selectedFile = await fileUploaded.innerText();
    const selectedFileMatchArr = selectedFile.match(/Selected File: ([\w.])+/);
    if(selectedFileMatchArr){
        console.log(`Derived from match ${selectedFileMatchArr[0]}`);
    }
    await uploadFile.setInputFiles([]);

    await page.waitForTimeout(3000);
})
