const { test,expect } = require("@playwright/test");
const Login = require("../PageObjects/Login");
const Dashboard = require("../PageObjects/Dashboard");
const Cart = require("../PageObjects/Cart");
const ShippingDetails = require("../PageObjects/ShippingDetails");
const Summary = require("../PageObjects/Summary");
const PoManager = require("../PageObjects/PoManager");
const { customtest } = require("../Utils/test-base");
const testData=JSON.parse(JSON.stringify(require('../Utils/placeorderTestData.json')))
for (const data of testData){ //array of data


test(`Shopping Cart Application using page Object Model for ${data.productname}`,async({page})=>{
    //const username="standard_user";
    //const password="secret_sauce"
    //const productname="Sauce Labs Backpack"
     const pomanager=new PoManager(page)
         // const login=new Login(page)
     const login=pomanager.getLoginPage()    
          await login.goto();
          await login.validlogin(data.username,data.password);
          //const dashboard=new Dashboard(page)
          const dashboard=pomanager.getdashBoard()
          await dashboard.selectProduct(data.productname)
          await dashboard.movetoCart()
          //const cart=new Cart(page)
          const cart=pomanager.getCart()
          await cart.checkout()
          //const shipping=new ShippingDetails(page);
          const shipping=pomanager.getShipping()
          await shipping.userDetails("shimi","Sathya","560100");
          await shipping.clickContinue();
          //const summary=new Summary(page)
          const summary=pomanager.getSummary() //to reduce network congestion
          await summary.summaryDetails()
          await summary.clickFinish()
          await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")


})
}
customtest('Customised Testcase',async({page,testDataForOrder})=>{
   const pomanager=new PoManager(page)
         // const login=new Login(page)
     const login=pomanager.getLoginPage()    
          await login.goto();
          await login.validlogin(testDataForOrder.username,testDataForOrder.password);
          //const dashboard=new Dashboard(page)
          const dashboard=pomanager.getdashBoard()
          await dashboard.selectProduct(testDataForOrder.productname)
          await dashboard.movetoCart()
          //const cart=new Cart(page)
          const cart=pomanager.getCart()
          await cart.checkout()  
})