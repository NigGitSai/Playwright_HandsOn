import {test} from '@playwright/test';

test("Fetch Base URL from Playwright config", async({request})=>{
   const response = await request.get('/booking');
   console.log(await response.json());
})