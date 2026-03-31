const{test, expect} = require('@playwright/test');


//test('First playwright test', async function()
//function will be replacing by symbol => means an arrow function which is a shorter syntax for writing function expressions and automatically treated as anonymous functions and which takes care of the binding of this keyword

test('Browser context playwright test', async ({browser}) => 
//async - when we use async it means that inside this function we will have some asynchronous operations, if you miss the async keyword then you cannot use await keyword inside this function
//await - this keyword means it will wait until the action is done other wise execution will continue for the next step without waiting previous step then it will lead to failure 
//browser- which is called global fixture in playwright test which is provided by playwright test by default and it is parameter of this async function will be passed to inside the body of this function that's why we declare the browser
//{browser}- wrap in curly braces then it will evaluate as a playwright test fixture if not given in curly braces then it is evaluated as a normal browser string value
{
    //Running in chromium browser - plugins/cookies are already present
    const context = await browser.newContext();//Creating browser context- which will open a fresh new browser without any plugins/cookies - called it as new instance - incognito mode
    const page = await context.newPage();//Creating a new page in the browser context
    await page.goto("https://studio.lysto.io");//Navigating to the url
    console.log(await page.title());//get title - print in the console
});

test('Page playwright test', async ({page}) =>
    //.only - it will execute only this test and ignore all other tests in the file
    //page - which is also called global fixture in playwright test which is provided by playwright test by default and it is parameter of this async function will be passed to inside the body of this function that's why we declare the page
//page - will reduce the code lines because we don't need to create browser context and page separately because it is already created by playwright test and provided as a global fixture
//browser - even browser is also not needed to declare because page is already associated with browser context and browser
{
    await page.goto("https://studio.lysto.io");//Navigating to the url
    //get title - assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Lysto Playtest");
    await page.click('//div[text()="We’re Game Developer"]');
    //css selector
    page.locator()
});