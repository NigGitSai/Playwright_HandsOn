import {test} from '@playwright/test';

test('Get request test 2', async({request})=>{
    //Base URL , headers configured in playwright config.ts
    const bookingId = 5;
    const response = await request.get(`/booking/${bookingId}`);
    console.log(await response.json());
    console.log( response.status())
    console.log( response.statusText())
})