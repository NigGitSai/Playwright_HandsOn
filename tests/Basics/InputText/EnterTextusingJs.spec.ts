import { documentation } from '@cucumber/cucumber/lib/formatter/builtin/index';
import { test, expect } from '@playwright/test';

test.beforeEach("Navigate to tutorials point", async ({ page }) => {
    await page.goto("https://www.tutorialspoint.com/selenium/practice/text-box.php");
})
test("Enter text using Javascript evaluate", async ({ page }) => {

    const fullName = page.locator("#fullname");

    await fullName.evaluate(ele => {
        (ele as HTMLInputElement).value = 'Marie Clawyer';
    });
})


test("Enter text using Javascript evaluate type 2", async ({ page }) => {
    await page.evaluate(() => {
       const fullName = document.querySelector('#fullname') as HTMLInputElement;
        fullName.value = 'Robyn vargas';
    })
})

test("Enter text using Javascript evaluate type 3", async ({ page }) => {
    const email = 'john.doe@gmail.com';

   const emailField =  page.locator("#email");

   emailField.evaluate((ele,emailvalue)=>{
    (ele as HTMLInputElement).value = emailvalue;
   },email)
})