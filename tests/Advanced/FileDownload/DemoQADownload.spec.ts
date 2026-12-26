import {test,expect} from '@playwright/test';
import * as fs from 'fs/promises';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

test("Demo QA Site Download test", async({page})=> {
    await page.goto('https://demoqa.com/upload-download');
    const downloadPromise = page.waitForEvent('download');
    const downloadBtn = page.getByRole('button',{name: 'Download'}).first();

    await downloadBtn.click();

    const download = await downloadPromise;

   const downloadedFile = path.basename(download.suggestedFilename());

    expect(downloadedFile).toBe('sampleFile.jpeg')
   const folderPath = path.resolve(process.cwd(),'DownloadFiles');

    await fs.mkdir(folderPath,{recursive: true});

    const filePath = path.join(folderPath,downloadedFile);

    await fs.rm(filePath,{ force: true });

    await download.saveAs(filePath);

    expect(await download.failure()).toBeNull();

    const fileStat = await fs.stat(filePath);

    expect(fileStat.isFile()).toBeTruthy();
    expect(fileStat.size).toBeGreaterThan(0);
})