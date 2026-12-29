import {test} from '@playwright/test';

test('Get request test 1', async({request})=>{
    const response = await request.get('https://restful-booker.herokuapp.com/booking',{
        headers: {
            Accept: 'application/json'
        }
    });
    console.log(await response.json());
})