export {};
import * as fs from 'fs/promises';
import * as path from 'path';

import { test, expect } from '@playwright/test';
test('Write to Text file to specifc dir', async ({ page }) => {
    let users = [
    { username: 'admin', password: 'admin123' },
    { username: 'user1', password: 'user123' }
];
    
    // Step 1: Create folder path
    let folderPath =  path.join(process.cwd(),'exportedTestData');

    // Step 2: Create folder if it doesn't exist
    await fs.mkdir(folderPath,{recursive: true});
    
    
    // Step 3: Convert array into string
    let data = JSON.stringify(users);

    //step 4 create file path
    let filePath =  path.join(folderPath,'users.txt');
   
   // Step 5: Write data into file
    await fs.writeFile(filePath,data,'utf-8');
    console.log('Users saved successfully');
})