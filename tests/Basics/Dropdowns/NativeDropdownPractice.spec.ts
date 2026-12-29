import {test,expect} from '@playwright/test';

test.beforeEach('launch tutorials point dropdown URL',async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/select-menu.php");
})

test("Select using label",async({page})=>{
    const selectOneDropdown = page.locator("#inputGroupSelect03");
    await selectOneDropdown.selectOption({label:'Dr.'});
    const selectedValue = await selectOneDropdown.inputValue();
    expect(selectedValue).toBe('1');

    await expect(selectOneDropdown.locator("option:checked")).toHaveText('Dr.');
})

test("Select using value",async({page})=>{
    const selectOneDropdown = page.locator("#inputGroupSelect03");
    await selectOneDropdown.selectOption('2');
    const selectedValue = await selectOneDropdown.inputValue();
    expect(selectedValue).toBe('2');

    await expect(selectOneDropdown.locator("option:checked")).toHaveText('Mr.');
})

test("Select using index",async({page})=>{
    const selectOneDropdown = page.locator("#inputGroupSelect03");
    await selectOneDropdown.selectOption({index:3});
    const selectedValue = await selectOneDropdown.inputValue();
    expect(selectedValue).toBe('3');

     await expect( selectOneDropdown.locator("option:checked")).toHaveText('Mrs.');
})

test('Print all options',async({page})=>{
    const selectOneDropdownOptions = page.locator("#inputGroupSelect03").locator('option');
    console.log(`Select one Dropdown options`);
    console.log(await selectOneDropdownOptions.allInnerTexts());
})

test('verify the total number of Options',async({page})=>{
    const selectOneDropdownOptions =   page.locator("#inputGroupSelect03").locator('option');
    expect(await selectOneDropdownOptions.count()).toBe(7);
})

test('verify Multi Select dropdown',async({page})=>{
    const selectOneDropdown =   page.locator("#inputGroupSelect03");
   const isMultiple  = await selectOneDropdown.evaluate(ele => (ele as HTMLSelectElement).multiple)

     expect(isMultiple).toBe(false);
})