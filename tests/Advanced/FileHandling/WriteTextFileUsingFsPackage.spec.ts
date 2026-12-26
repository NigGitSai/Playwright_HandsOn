export {};
import * as fs from 'fs';
import { test, expect } from '@playwright/test';
test('Write to Text file', async ({ page }) => {
let users: string [] = [
    'admin@gmail.com',
    'user1@gmail.com',
    'user2@gmail.com'
];

let data = users.join('\n');

fs.writeFile('TestData1.txt',data,(err)=>{
    if(err){
        console.log(err);
    } else {
        console.log('Data Written Successfully');
    }
})
})