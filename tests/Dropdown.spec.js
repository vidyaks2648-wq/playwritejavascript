const{test , expect} = require ('@playwright/test');

test('Dropdown handling', async ({page}) =>
{
    await page.goto("https://studio.lysto.io");
    await page.click('//div[text() ="We’re Game Developer"]');
    await page.locator("//input[@placeholder='Email']").fill('wilifow156@calorpg.com');
    await page.click("//button[text()='Test Login']");
    await page.locator("//span[text()='+ Create a Playtest Request']").click();
    await page.click("//p[text()='Single-Session']");
    await page.locator("//input[@placeholder='Enter Project Name']").fill("Automatioin project");

    //Dropdown handling
    const Dropdown = await page.locator("#demo-simple-select");
    await Dropdown.click();//storing dropdown locator in a variable
    //If it is a real select dropdown then we can use selectOption method to select the value from the dropdown
    //await Dropdown.selectOption("AngryBirds"); //selectOption - to select the value from the dropdown

    //If it is a custom dropdown (Material UI)then we have to click the dropdown and then click the value from the list
    await page.locator("//li[@data-value='AngryBirds']").click(); //page.locator used instead of dropdown.locator because the value is outside the dropdown tag in the html dom structure

    //Radio button clicking and here using class locator because all radio buttons have same name and different values so using class locator which is common for all radio buttons
    await page.locator(".radio-label").nth(1).click(); //nth - to select the index of the radio button , there are 4 radio buttons so index will be 0,1,2,3 and here i'm selecting 2nd radio button

    //Again selecting 1st radio button
    await page.locator(".radio-label").nth(0).click(); //selecting 1st radio button and .first() can also be used instead of nth(0)

    //selecting last radio button
    await page.locator(".radio-label").last().click(); //selecting last radio button and .last() can also be used instead of nth(3)
   
    await expect(page.locator(".radio-label").nth(0)).toBeVisible(); //assertion to verify the radio button is visible on the page
    await expect(page.locator(".radio-label").first()).toBeChecked(); //assertion to verify the radio button is checked
    console.log(await page.locator(".radio-label").last().isChecked()); //to verify the radio button is checked - it will return boolean value true or false and print in the console, true-checked , false- not checked

    await page.locator("text='Next'").click(); //text locator - in playwright we can use text locator directly without using xpath or css selector

    await page.pause();
})