const {test,expect} = require("@playwright/test");
//applying network wait
test('@web client app login',async({page})=>{
await page.goto("https://www.saucedemo.com");
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click();
await page.waitForLoadState("networkidle");//It will wait for the entire page.Scope is page level
await page.locator(".inventory_item_name").first().waitFor()//it waits for specific element in the DOM to meet certain condition.Scope is Element level.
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
await page.locator(".inventory_item_name").waitFor()
await page.locator("#checkout").click()
await page.locator("#first-name").fill("shimi")
await page.locator("#last-name").fill("Sathya")
await page.locator("#postal-code").fill("560100")
await page.locator("#continue").click()
await page.locator(".summary_info").waitFor()
console.log(await page.locator(".summary_subtotal_label").textContent());
await expect(page.locator(".summary_subtotal_label")).toHaveText("Item total: $29.99")
await page.locator("#finish").click()
await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")

//await page.pause()
})
