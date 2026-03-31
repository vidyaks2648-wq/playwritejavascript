// pages/POM.page.js

export class POMPage {

    constructor(page) {
        this.page = page;

        //Login Page Elements
        this.devTypeBtn = page.locator("//div[text()='We’re Game Developer']");
        this.emailInput = page.locator("//input[@placeholder='Email']");
        this.loginBtn = page.locator("text='Test Login'");

        // Slider main container
        this.sliderContainer = page.locator('[data-testid="slider-container"]');

        // Slider thumbs (Material UI uses data-index="0" and "1")
        this.minThumb = page.locator('input[aria-label="Age Range"][data-index="0"]');
        this.maxThumb = page.locator('input[aria-label="Age Range"][data-index="1"]');
        this.genderSlider = page.locator('input[aria-label="GenderRatio"][data-index="0"]');

        //Genres dropdown elements - randomly selecting multiple options
        this.genredropdown = page.locator("//span[text()='Select game genres']");
        this.options = page.locator("div.flex.items-center.justify-between.gap-2\\.5");

        //No. of days slider elements
        this.sliderInput = page.locator('span[data-index="0"] input[type="range"]');

     
    }
    // Navigate to the application URL
    async goto(){
        await this.page.goto("https://ptweb.lysto.io/");
    }

    //Selecting multiple random genres from the dropdown
    async selectRandomGenres(count = 4) {
        await this.genredropdown.click();
        const optionCount = await this.options.count();
        let selectedIndexes = new Set();

        while (selectedIndexes.size < count) {
            const randomIndex = Math.floor(Math.random() * optionCount);
            if (!selectedIndexes.has(randomIndex)) {
                selectedIndexes.add(randomIndex);
                await this.options.nth(randomIndex).click();
            }
        }
        await this.page.locator('body').click(); //to close the dropdown after selection
    }

    async login(email) {
        await this.devTypeBtn.click();
        await this.emailInput.fill(email);
        await this.loginBtn.click();
    }
    
    // Method to set minimum slider value using fill()
    async setMinValue(value) {
        await this.minThumb.fill(value.toString());
    }

    // Method to set maximum slider value using fill()
    async setMaxValue(value) {
        await this.maxThumb.fill(value.toString());
    }

    // Drag slider by pixel
    async dragMinThumb(pixels) {
        const box = await this.minThumb.boundingBox();
        await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await this.page.mouse.down();
        await this.page.mouse.move(box.x + pixels, box.y + box.height / 2);
        await this.page.mouse.up();
    }

    async dragMaxThumb(pixels) {
        const box = await this.maxThumb.boundingBox();
        await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await this.page.mouse.down();
        await this.page.mouse.move(box.x + pixels, box.y + box.height / 2);
        await this.page.mouse.up();
    }
    // Method to set gender ratio slider value using fill()
    async setGenderRatio(value) {
    await this.genderSlider.fill(value.toString());
}

    // Method to set number of days using slider
   async setSliderValue(value) {
    const input = document.querySelector('span[data-index="0"] input[type="range"]');
    await slider.waitFor({ state: "attached" });
    await slider.scrollIntoViewIfNeeded();
    await slider.waitFor({ state: "visible" });

    await this.page.evaluate(({value}) => {
    const input = document.querySelector('span[data-index="0"] input[type="range"]');
    if(!input) return console.log("Slider input not found");
    input.value = value;

    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, { value });
}
}