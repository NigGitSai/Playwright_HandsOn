import { test, expect } from '@playwright/test';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';


test('Let code file download validation', async ({ page }) => {

    await page.goto('https://letcode.in/file');

    const downloadPromise = page.waitForEvent('download');
    const downloadExcel = page.locator('#xls').first();
    await downloadExcel.click();

    const download = await downloadPromise;

    const fileName = path.basename(download.suggestedFilename());

    console.log(`Playwright temp download location ${await download.path()}`);
    console.log('Downloaded File Name:', fileName);


    // STEP 7: Verify filename
    expect(fileName).toBe('sample.xlsx');

    const downloadDirectory = path.resolve(process.cwd(), 'DownloadFiles');

    await fs.mkdir(downloadDirectory, { recursive: true });

    // STEP 9: Construct complete file path
    const filePath = path.join(downloadDirectory, fileName);


    await fs.rm(filePath, { force: true });

    // STEP 11: Save downloaded file to the specified location
await download.saveAs(filePath);


// STEP 12: Verify download did not fail
expect(await download.failure()).toBeNull();

// STEP 13: Verify file exists and is not empty
const fileStats =  await fs.stat(filePath);
expect(fileStats.isFile()).toBe(true);
expect(fileStats.size).toBeGreaterThan(0);

})