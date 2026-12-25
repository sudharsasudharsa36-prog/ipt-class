import {test} from '@playwright/test';

test ('windowsHandling', async({browser,context,page})=>{
     await page.goto("https://www.maxfashion.in/in/en/");
     await page.getByPlaceholder("what are you looking for?").fill("shirt");
     await page.keyboard.press("Enter");
     await page.waitForLoadState("domcontentloaded");

     const [page2] = await Promise.all([
        context.waitForEvent('page'), 
        page.click('[alt="Men Checked Regular Fit Shirt"]')
     ])
     await page2.waitForLoadState();

     await page2.getByRole("button",{name:"S", exact:true}).click();
     await page2.waitForTimeout(4000)

     await page.bringToFront();

     const [page3] =await promise.all([
      context.waitForEvent('page'),
      page.locator('[alt="Men Striped Regular Fit Shirt"]').first().click()
     ])

     await page3.waitForLoadState();
     await page2.bringToFront()
     await page.close();



    })