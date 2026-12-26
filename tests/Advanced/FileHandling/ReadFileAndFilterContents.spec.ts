import * as fs from 'fs/promises';
import * as path from 'path';
import {test,expect} from '@playwright/test';

test("Read Login results and filter failed login data", async({page})=>{
   let filePath = path.join(process.cwd(),"testdata","login-results.txt");
   let data =  await fs.readFile(filePath,'utf-8');
   let lines = data.split(/\r?\n/);
   for(let line of lines){
    if(line.includes('FAIL')){
        console.log(line);
    }
   }
})