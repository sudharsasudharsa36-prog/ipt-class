import {test,flipkart} from '@playwright/test';

test('open flipkart',async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.waitForTimeout(3000);
    const title = await page.title();
    console.log(await page.url());
    console.log(title);

    await page.screenshot({path:"./screen shot/flipkart.png"})
}) 