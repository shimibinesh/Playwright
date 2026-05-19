const { Before, AfterStep, Status, After } = require("@cucumber/cucumber");
const { chromium } = require("playwright/test");

Before(async function() {
   console.log("I am first") 
            const browser=await chromium.launch({headless:false});
            const context=await browser.newContext();
            this.page=await context.newPage();
})
AfterStep(async function({result}) {
    if(result.status===Status.FAILED){
        const buffer=await this.page.screenshot();
        await this.page.screenshot({path:'screenshot1.png'});
        this.attach(buffer.toString('base64'),'base64:image/png');
        console.log("screenshot logged")
    }
})
After(async function(){
    console.log("I am last")
})
