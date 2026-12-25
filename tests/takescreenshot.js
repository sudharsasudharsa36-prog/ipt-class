// @ts-check
import { chromium } from 'playwright';
 (async () =>{
  
    const browser = await chromium.launch({ headless:false});
    const page = await browser.newPage();
    await page.goto('https://www.amazon.in/');
    await page.screenshot({path: 'amazonsearch.png', fullPage: true});

    await page.waitForTimeout(5000);

    await browser.close();

})();


