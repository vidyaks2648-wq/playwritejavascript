// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  // testDir: './tests',
  testDir: '.',         // root directory
  testMatch: [
    "tests/**/*.spec.js",
    "PtwebScripts/**/*.spec.js"
  ],
  timeout: 60 * 1000, //60 seconds max time for each test
  expect:{
    timeout: 50000, //50 seconds - default timeout for expect assertions
  },
  reporter: 'html',
   use: {
    browserName: 'chromium', //browser name can be 'chromium', 'firefox', or 'webkit'.
    headless : false, //false - will open the browser in headed mode & true - will open the browser in headless mode, it will controls adding --headed flag while running the tests ex: npx playwright test --headed

    launchOptions: {
      args : ['--start-maximized'], //to maximize the browser window
      slowMo: 1000, //1 second delay
      //launchOption - is used to pass the options while launching the browser
      //slowMo - will slow down the execution by the given ms time
      
    },
    viewport : null, //to set the viewport to null to get the full screen size of the monitor
  },


});

module.exports = config;
