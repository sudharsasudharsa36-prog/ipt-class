import {test} from '@playwright/test';

test('login page', async({page})=>{
    await page.goto("https://www.amazon.in/");
})