import * as fs from 'fs/promises';
import * as path from 'path';
import { test, expect } from '@playwright/test';

test('Read File and Print Each line',async({page})=>{
 let filePath = path.join(process.cwd(),'exportedTestData','users.txt');
   let data =  await fs.readFile(filePath,'utf-8');
  let lines: string[] = data.split(/\r?\n/);

  for(let line of lines){
    console.log(line);
  }

})