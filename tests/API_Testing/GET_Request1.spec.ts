import {test} from '@playwright/test';

test('Get request test 1', async({request})=>{
    const response = await request.get('https://restful-booker.herokuapp.com/booking');
    console.log(await response.json());
    const responseJson = await response.json();
    console.log(await response.status())
    console.log(await response.statusText())
})