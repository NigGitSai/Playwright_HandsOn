import {test,expect} from '@playwright/test';

test("Get Request with query param",async({request})=>{
  const response =   await request.get('https://restful-booker.herokuapp.com/booking',{
        params: {
            firstname: 'Eric',
            lastname: 'Smith'
        }
    })

    const responseJson = await response.json();
    console.log(responseJson);
    expect( response.status()).toBe(200);
})