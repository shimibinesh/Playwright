const {test,expect} = require("@playwright/test");
test.describe.configure({mode:"parallel"})//to run the tests parallel
//older method of writing testcase
test('first playwright test',async function() {
    
}
)
//newer method
test('browser context playwright test',async({browser})=>{
   const context=await browser.newContext();//await is used for sequence execution
   const page=await context.newPage();//await should be used for each object creation
   await page.goto("https://google.com");
   console.log(await page.title())
   await page.goto("https://www.saucedemo.com");
   await page.locator("#user-name").fill("standard user");
   await page.locator("#password").fill("secret_sauce");
   await page.locator("#login-button").click();
   //await page.pause();
   console.log(await page.locator("h3[data-test='error']").textContent())
   await expect(page.locator("h3[data-test='error']")).toContainText("Epic sadface")
   await expect(page.locator("h3[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service");
   const Username=page.locator("#user-name")
   const login=page.locator("#login-button");
   await Username.fill("");
   await Username.fill("standard_user");
   await login.click();
   const cardtitle=page.locator(".inventory_item_name")
   console.log(await cardtitle.first().textContent());
   console.log(await cardtitle.nth(1).textContent());
   console.log(await cardtitle.last().textContent());
   console.log(await cardtitle.allTextContents());

  // await page.pause();



}
)
//page context
test('page playwright test',async({page})=>{
    await page.goto("https://google.com");
     console.log(await page.title())
    await expect(page).toHaveTitle("Google")//Assertions check using 'expect'
    })
    test('UIControls',async({page})=>{
     await page.goto("https://selenium.qabible.in/index.php")   
    await page.locator("//a[normalize-space()='Input Form']").click()
    await page.locator("//a[normalize-space()='Checkbox Demo']").click()
    await page.locator("#gridCheck").check()
    await expect(page.locator("#gridCheck")).toBeChecked()
    expect(await page.locator("#gridCheck").isChecked()).toBeTruthy()//another method of assertion
    await page.locator("a[href='radio-button-demo.php']").click()
    await page.locator("#inlineRadio1").check()
    await expect(page.locator("#inlineRadio1")).toBeChecked()
    await page.locator("a[href='select-input.php']").click()
    await page.locator("#single-input-field").selectOption("Red")
    await expect(page.locator("#message-one")).toHaveText("Selected Color : Red")
     await page.locator("a[href='form-submit.php']").click()
     await page.locator("#validationCustom01").fill("Shimi")
     await page.locator("#validationCustom02").fill("Sathya")
     await page.locator("#validationCustomUsername").fill("Shimisathya")
     await page.locator("#validationCustom03").fill("Bangalore")
     await page.locator("#validationCustom04").fill("Karnataka")
     await page.locator("#validationCustom05").fill("560100")
     await page.locator("#invalidCheck").check()
     await page.locator("text='Submit form'").click()
     await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!")
    await page.locator("//a[normalize-space()='Simple Form Demo']").click()
    await page.locator("#single-input-field").fill("Hello world")
    await page.locator("#button-one").click()
    await expect(page.locator("#message-one")).toHaveText("Your Message : Hello world")
//await page.pause()
    })
    //Testcase-Child window and new tab
 test('Child window and New tab handling',async({browser})=>{
      const context=await browser.newContext()
      const page=await context.newPage()
      await page.goto("https://www.google.com")
      const [childpage]=await Promise.all([context.waitForEvent('page'),page.evaluate(()=>window.open('https://www.saucedemo.com'))])
      const newTab=await context.newPage()
      await newTab.goto("https://www.github.com")
     // await page.pause()
      })
//npx playwright codegen https://www.saucedemo.com .coe is automatically generated when running the sauce demo site manually
      //import { test, expect } from '@playwright/test';

test ('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('shimi');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('sathya');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('560100');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});
test('special  locators',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    //await page.locator("//a[normalize-space()='Input Form']").click()
    await page.getByRole("link",{name:'Input Form'}).click()
    //await page.locator("//a[normalize-space()='Checkbox Demo]").click()
    await page.getByRole("link",{name:'Checkbox Demo'}).click()
    await page.getByLabel("Click on this check box").check() //using special locator getByLabel
    //await page.locator("//a[normalize-space()='Radio Buttons Demo']").click()
     await page.getByRole("link",{name:'Radio Buttons Demo'}).click()
    await page.getByLabel("45 to 60").click()
    //await page.locator("//a[normalize-space()='Select Input']").click()
    await page.getByRole("link",{name:'Select Input'}).click()
    await page.getByLabel("Select Color").selectOption("Yellow")
    //await page.locator("//a[normalize-space()='Form Submit']").click()
    //await page.getByRole("link",{name:'Form Submit'}).click()
    await page.getByRole("link",{name:'Form Submit',exact:true}).click()
    await page.getByPlaceholder("First name").fill("Shimi")
    await page.getByPlaceholder("Last name").fill("Sathya")
    await page.getByPlaceholder("Username").fill("Shimisathya")
    await page.getByPlaceholder("City").fill("Bangalore")
    await page.getByPlaceholder("State").fill("Karnataka")
    await page.getByPlaceholder("Zip").fill("560100")
    await page.getByLabel("Agree to terms and conditions").check()
    await page.getByRole("button",{name:'Submit form'}).click()
    await page.getByRole("link",{name:'Simple Form Demo'}).click()
    await page.getByPlaceholder("Message").fill("Hello world")
    await page.getByRole("button",{name:'Show Message'}).click()
    await page.getByText("Your Message : Hello world").isVisible()
    await page.getByRole("link",{name:'Home'}).click()
    //await page.pause()

})
//npx playwright codegen https://saucedemo.com//codegen command to generate code automatically by manually executing the steps .playwright code is generating


 

     
