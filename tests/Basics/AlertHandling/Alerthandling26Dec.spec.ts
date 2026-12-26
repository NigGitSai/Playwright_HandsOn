import {test,expect} from '@playwright/test';

test.beforeEach('Navigate to Let code Alerts page',async({page})=>{
 await page.goto('https://letcode.in/alert');
})
test('Handle Simple Alert',async({page})=>{

     // Wait for the alert event
   const dialogPromise = page.waitForEvent('dialog');

     // Trigger the alert
   const clickSimpleAlert = page.getByRole('button',{name: 'Simple Alert'}).first().click();

 // Capture the dialog
  const dialog = await dialogPromise;

  // Validate alert type
  expect(dialog.type()).toBe('alert');

   // Validate alert message
   expect(dialog.message().length).toBeGreaterThan(0);

  console.log('Alert Message:', dialog.message());
   // Accept the alert
   await dialog.accept();

   await clickSimpleAlert;
})

test('Confirm Alert Practice',async({page})=>{
   const dialogPromise = page.waitForEvent('dialog');

   const confirmAlertClick = page.getByRole('button',{name:'Confirm Alert'}).first().click();

    const dialog = await dialogPromise;

    expect(dialog.type()).toBe('confirm');

    await dialog.dismiss();

    await confirmAlertClick;

})

test('Prompt Alert practice',async({page})=>{
    const dialogPromise = page.waitForEvent('dialog');

   const promptAlertClick = page.getByRole('button',{name:'Prompt Alert'}).first().click();


   const dialog = await dialogPromise;
   expect(dialog.type()).toBe('prompt');

   console.log('Default Value:', dialog.defaultValue());

    console.log('Alert Message:', dialog.message());

    await dialog.accept('TestUser');

    await promptAlertClick;

    await expect(page.locator('#myName')).toHaveText('Your name is: TestUser');
})
