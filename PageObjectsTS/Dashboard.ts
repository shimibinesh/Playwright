import { Locator, Page } from "playwright/test"

export class Dashboard{
    page:Page
    item:Locator
    product:Locator
    cart:Locator
   constructor(page:Page){
  this.page=page
  this.item=page.locator(".inventory_item_name")
  this.product=page.locator(".inventory_item")
  this.cart=page.locator(".shopping_cart_link")


   } 
   async selectProduct(productname:string){
    await this.page.waitForLoadState("networkidle");//It will wait for the entire page.Scope is page level
await this.item.first().waitFor()//it waits for specific element in the DOM to meet certain condition.Scope is Element level.
console.log(await this.item.allTextContents())

//const productname="Sauce Labs Backpack"
const count=await this.item.count()
console.log(count)
for(let i=0;i<count;i++)
{
    if(await this.item.nth(i).textContent()===productname)
    {
       await this.product.nth(i).locator("text=Add to cart").click()
        break//keyword to exit from the loop
    }
}
   }
   async movetoCart(){
    await this.cart.click()
   }

}
//module.exports=Dashboard;