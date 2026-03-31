const {test, expect} = require('@playwright/test');

test ('Login and using all locators', async ({page}) => 
{
    const Email= page.locator("//input[@placeholder='Enter your work email']"); //storing locator in a variable
    await page.goto ("https://studio.lysto.io");
    await page.click('//div[text()="We’re Game Developer"]');
    //click - directly we can use click method
    //fill - typing value in the text box
    await Email.fill('vidyashree@gmail.com');
    await page.locator('#lysto-button').click(); //using id locator with # symbol

    //Extracting the error message and printing in the console
    console.log(await page.locator('text=Enter your company email').textContent());
    //textcontent - it will extract the text from the locator
    await expect(page.locator('text=Enter your company email')).toContainText('company'); //assertion to verify the error message or text
    await Email.fill(""); //clearing the text box

    //css sector - if you are using * with the attribute it means it will locate the value which contains partial value ex: style* = display and after display there are other values also
    await page.locator("//input[@placeholder='Email']").fill('vidyashree.ks@lysto.io');
    await page.locator("//button[text()='Test Login']").click(); //using click after locating the element



    await page.pause(); //it will pause the execution and open playwright inspector to see the steps
})