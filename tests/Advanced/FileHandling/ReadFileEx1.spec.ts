import * as fs from 'fs/promises';
import * as path from 'path';
import { test, expect } from '@playwright/test';

test("Read text file data ",async({page})=>{
    let filePath = path.join(process.cwd(),'testdata/Folder1','logindata.json');

    let data = await fs.readFile(filePath, 'utf-8');
    console.log(data);
})