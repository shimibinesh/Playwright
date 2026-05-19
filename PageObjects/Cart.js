class Cart{
    constructor(page){
        this.page=page
        this.product=page.locator(".inventory_item_name")
        this.checkoutButton=page.locator("#checkout")

    }
    async checkout(){
        await this.product.waitFor()
        await this.checkoutButton.click()
    }
}
module.exports=Cart;