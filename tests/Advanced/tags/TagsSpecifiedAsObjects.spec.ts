import {test} from "@playwright/test";
test.describe("Tags test describe block ",{tag:"@describe1"},()=>{
test("Test 1 under describe block ",{tag:"@smoke1"},async({page})=>{
 await page.goto("https://playwright.dev/");  
  console.log("Test 1 under describe block");
 })

 test("Test 2 under describe block",{tag:"@sanity"},async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/");  
  console.log("Test 2 under describe block");
 })

  test("Test 3 under describe block ",{tag:["@Regression1","@smoke1"]},async({page})=>{
 await page.goto("https://github.com/"); 
 console.log("Test 3 under describe block"); 
 })
})

 test("Test 4 not under describe block",async({})=>{
    console.log("Test 4 not under describe block")
 })

  test("Test 5 not under describe block ",{tag:"@Regression1"},async({page})=>{
    console.log("Test 5 not under describe block");
    await page.goto("https://support-hub.tricentis.com/");
 })