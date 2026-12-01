import {test, expect} from '@playwright/test';

test.skip('Drag and Drop test using Mouse property',async({page})=>{
    await page.goto("https://demoqa.com/droppable");

    const draggable = page.locator("#draggable").first();
    const droppable = page.locator("#droppable").first();

    await draggable.hover();
    await page.mouse.down();
    await droppable.hover();
    await page.mouse.up();
    await expect(droppable).toHaveText('Dropped!');
})

test('Drag and Drop test using drag to method',async({page})=>{
    await page.goto("https://practice.rcvacademy.com/drag-drop");
    await page.waitForURL(/\/drag-drop$/,{timeout:5000})
    
    const draggable = page.locator("#drag-source-box").first();
    const droppable = page.locator("#drag-target-box").first();
    await draggable.waitFor({state:'visible',timeout:5000});
    await draggable.scrollIntoViewIfNeeded(); 
    await draggable.dragTo(droppable,{
    steps: 50,
  });
    await expect(droppable).toHaveText('Dropped!');
})

