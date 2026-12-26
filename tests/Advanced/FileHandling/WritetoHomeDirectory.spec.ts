export {};
import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';

import { test, expect } from '@playwright/test';

test('Write text file in User Home Directory',async({page})=>{
    let users = [
    { username: 'admin', password: 'admin123' },
    { username: 'user1', password: 'user123' }
];

  let homeDir = os.homedir();
  let filePath = path.join(homeDir,"UserDetails.txt");
  let data = JSON.stringify(users);
  
  await fs.writeFile(filePath,data,'utf-8');

  console.log('User details saved');
    
})