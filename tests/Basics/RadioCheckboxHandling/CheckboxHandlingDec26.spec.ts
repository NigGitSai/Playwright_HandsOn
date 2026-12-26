import {test,expect} from '@playwright/test';

test("Handle Checkbox test", async({page})=>{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/check-box.php");

  await page.locator("//li[@id='bs_1']/span[@class='plus']").first().click();
  await page.locator("//li[@id='bf_1']/span[@class='plus']").first().click();
  await page.locator("//li[@id='bf_2']/span[@class='plus']").first().click();
  
  const mainLevel1 = page.locator("#c_bs_1");

  expect(mainLevel1).toBeEnabled();
  await mainLevel1.check();
  

  const mainLevel1CheckBoxes = await page.locator("#bs_1").getByRole('checkbox').all();

  for(const checkBox of mainLevel1CheckBoxes){
      await expect(checkBox).toBeChecked();
  }

   await mainLevel1.uncheck();

   for(const checkBox of mainLevel1CheckBoxes){
      await expect(checkBox).not.toBeChecked();
  }

    await page.locator("//li[@id='bs_2']/span[@class='plus']").first().click();
    await page.locator("//li[@id='bf_3']/span[@class='plus']").first().click();

  const subLevel3 = page.locator("#c_bf_3");
  await subLevel3.setChecked(true);

  const subLevel3ChkBoxes = await page.locator('#bf_3').getByRole('checkbox').all();

  for(const subCheckbox of subLevel3ChkBoxes){
    await expect(subCheckbox).toBeChecked();
  }

  await subLevel3.setChecked(false);

 for(const subCheckbox of subLevel3ChkBoxes){
    await expect(subCheckbox).not.toBeChecked();
  }

})