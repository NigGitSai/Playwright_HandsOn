import {test,expect} from '@playwright/test';

test('To match snapshot practice',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/tables');

   const para1 = page.locator('div.example p').first();
   expect(await para1.textContent()).toMatchSnapshot('FirstParaSnapshot.txt');
})