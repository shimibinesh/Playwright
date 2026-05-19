class ShippingDetails{
constructor(page){
    this.page=page
    this.firstname=page.locator("#first-name")
    this.lastname=page.locator("#last-name")
    this.postalcode=page.locator("#postal-code")
    this.continue=page.locator("#continue")

}
async userDetails(fname,lname,zip){
    await this.firstname.fill(fname)
    await this.lastname.fill(lname)
    await this.postalcode.fill(zip)
}
async clickContinue(){
    await this.continue.click()
}
}
module.exports=ShippingDetails;