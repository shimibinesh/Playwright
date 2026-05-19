import { Locator, Page } from "playwright/test"

export class ShippingDetails{
    page:Page
    firstname:Locator
    lastname:Locator
    postalcode:Locator
    continue:Locator
constructor(page:Page){
    this.page=page
    this.firstname=page.locator("#first-name")
    this.lastname=page.locator("#last-name")
    this.postalcode=page.locator("#postal-code")
    this.continue=page.locator("#continue")

}
async userDetails(fname:string,lname:string,zip:string){
    await this.firstname.fill(fname)
    await this.lastname.fill(lname)
    await this.postalcode.fill(zip)
}
async clickContinue(){
    await this.continue.click()
}
}
//module.exports=ShippingDetails;