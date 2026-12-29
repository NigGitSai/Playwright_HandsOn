import {test,request, APIRequestContext} from '@playwright/test';

let apiContextRequest: APIRequestContext;
test.beforeAll("Assign Base URL", async({})=>{
   apiContextRequest = await request.newContext({
        baseURL: 'https://restful-booker.herokuapp.com'
    })
})

test("Get Method test 2",async({})=>{
  const response =  await apiContextRequest.get('/booking');
  console.log(await response.json());
})
