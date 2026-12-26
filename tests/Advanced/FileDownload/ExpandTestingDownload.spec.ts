import {test,expect} from '@playwright/test';
import * as fs from 'fs/promises';
import * as path from 'node:path';

test('Expand testing download',async({page})=>{

    await page.goto('https://practice.expandtesting.com/download');

    const downloadPromise = page.waitForEvent('download');
   
    const carImgDownloadLink = page.getByRole('link',{name:'1798266758950_car.jpg',exact: false});

    await carImgDownloadLink.click();

    const download = await downloadPromise;

   const downloadedFileName =  path.basename(download.suggestedFilename());

   expect(downloadedFileName).toBe('1798266758950_car.jpg');

   expect(await download.failure()).toBeNull();

  const downloadDir = path.resolve(process.cwd(),'DownloadFiles');

    await fs.mkdir(downloadDir,{recursive: true});

    const filePath = path.join(downloadDir,downloadedFileName);

    await fs.rm(filePath,{force: true});
    await download.saveAs(filePath);
    
   const downloadFileStat = await fs.stat(filePath);
   expect(downloadFileStat.isFile()).toBeTruthy();
   expect(downloadFileStat.size).toBeGreaterThan(0);

})