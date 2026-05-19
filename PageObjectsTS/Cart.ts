import {Locator, Page} from "@playwright/test"
export class Cart{
    page:Page
    product:Locator
    checkoutButton:Locator
    constructor(page:Page){
        this.page=page
        this.product=page.locator(".inventory_item_name")
        this.checkoutButton=page.locator("#checkout")

    }
    async checkout(){
        await this.product.waitFor()
        await this.checkoutButton.click()
    }
}
//module.exports=Cart;