const {test,expect} = require("@playwright/test");

//applying network wait
test('@web client app login',async({page})=>{
await page.goto("https://www.saucedemo.com");   
await page.getByPlaceholder("Username").fill("standard_user")
await page.getByPlaceholder("Password").fill("secret_sauce")
await page.getByRole("button",{name:'Login'}).click()
await page.waitForLoadState("networkidle");
await page.locator(".inventory_item_name").first().waitFor()
console.log(await page.locator(".inventory_item_name").allTextContents())
//await page.getByText("Sauce Labs Backpack").waitFor()
//await page.getByLabel("Swag Labs").allTextContents()
console.log(await page.locator(".inventory_item_name").allTextContents())
const product=page.locator(".inventory_item")
const productname="Sauce Labs Backpack"
const count=await page.locator(".inventory_item_name").count()
console.log(count)
for(let i=0;i<count;i++)
{
    if(await page.locator(".inventory_item_name").nth(i).textContent()===productname)
    {
       await product.nth(i).locator("text=Add to cart").click()
        break//keyword to exit from the loop
    }
}
await page.locator(".shopping_cart_link").click()
await page.getByText("Sauce Labs Backpack").waitFor()
await page.getByRole("button",{name:'Checkout'}).click()
await page.getByPlaceholder("First Name").fill("Shimi")
await page.getByPlaceholder("Last Name").fill("Sathya")
await page.getByPlaceholder("Zip/Postal Code").fill("560100")
await page.getByRole("button",{name:'Continue'}).click()
await page.getByText("Sauce Labs Backpack").waitFor()
await expect(page.getByText("Item total: $29.99")).toBeVisible()
await page.getByRole("button",{name:'Finish'}).click()
await expect(page.getByText("Thank you for your order!")).toBeVisible()
//await page.pause()



})