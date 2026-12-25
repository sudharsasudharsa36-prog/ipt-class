import {test} from '@playwright/test';

test ('MultipleFrame', async({page})=>{
    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
    
    const frame1=page.frameLocator('#frm1');
    await frame1.locator("//select[@id='course']").selectOption({value:'java'});

    const frame3 = page.frameLocator('#frm3');
    const frame3_1 =frame1.frameLocator('#frm1');
    await frame3_1.locator('#course').selectOption("java");
    const frame3_2 = frame3.frameLocator('#frm2');
    await frame3_2.locator('#firstName').fill("son");
    await frame3_2.locator('#lastName').fill("N");
    await frame3_2.locator('#femalerb').check();
    await frame3_2.locator('englishchbx').check();

});