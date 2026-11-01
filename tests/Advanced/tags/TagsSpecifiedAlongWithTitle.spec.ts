import {test} from "@playwright/test";
test.describe("Tags test describe block @describeTag",()=>{
test("Test 1 under describe block @smoke",async({page})=>{
 await page.goto("https://playwright.dev/");  
  console.log("Test 1 under describe block");
 })

 test("Test 2 under describe block @Regression",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/");  
  console.log("Test 2 under describe block");
 })

  test("Test 3 under describe block @smoke @Regression",async({page})=>{
 await page.goto("https://github.com/"); 
 console.log("Test 3 under describe block"); 
 })
})

 test("Test 4 not under describe block",async({})=>{
    console.log("Test 4 not under describe block")
 })

  test("Test 5 not under describe block @Regression",async({page})=>{
    console.log("Test 5 not under describe block");
    await page.goto("https://support-hub.tricentis.com/");
 })