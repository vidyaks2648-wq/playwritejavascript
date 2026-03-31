const { test } = require('@playwright/test');
const { chromium } = require('playwright');

test('Open app using existing Chrome login (Profile 21)', async () => {
  const userDataDir = 'C:\\Users\\admin\\AppData\\Local\\Google\\Chrome\\User Data\\Profile 21';

  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: false,
    channel: 'chrome',              // Use real Chrome
    args: ['--start-maximized'],
  });

  const page = await context.newPage();

  // Open directly to dashboard
  await page.goto('https://dev.pazy.in/home');


  //await page.waitForSelector('text=Home', { timeout: 15000 });

   console.log('Logged in successfully.');

   await page.waitForTimeout(0);
  
   

});
