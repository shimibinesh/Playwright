const { chromium, expect } = require("playwright/test");
const PoManager = require("../../PageObjects/PoManager");
const { Given, When, Then } = require("@cucumber/cucumber");


         Given('the username {string} and password {string} and click on the login button', async function (username, password) {
            
            this.pomanager=new PoManager(this.page)
           const login=this.pomanager.getLoginPage()    
          await login.goto();
          await login.validlogin(username,password);
         });

         When('the dashboard is displayed and the product {string} is added to the cart', async function (productname) {
           const dashboard=this.pomanager.getdashBoard()
          await dashboard.selectProduct(productname)
          await dashboard.movetoCart()
         });

   

         Then('the mycart is displayed and click on the checkout button', async function () {
           const cart=this.pomanager.getCart()
          await cart.checkout()
         });

   

         When('the shipping details are entered and the continue button is clicked', async function () {
           const shipping=this.pomanager.getShipping()
          await shipping.userDetails("shimi","Sathya","560100");
          await shipping.clickContinue();
         });

   

         Then('the summary of mycart is displayed', async function () {
           this.summary=this.pomanager.getSummary() //to reduce network congestion
          await this.summary.summaryDetails()
          
         });

   

         When('the finish button is clicked', async function () {
           await this.summary.clickFinish()
         });

   

         Then('the order is placed and the message-Thank you for your order is displayed', async function () {
           await expect(this.page.locator(".complete-header")).toHaveText("Thank you for your order!")
         });

         //second scenario

         Given('the username {string} and password {string} click on the login button', async function (uname, pass) {
            await this.page.goto("https://www.saucedemo.com");
            await this.page.locator("#user-name").fill(uname);
            await this.page.locator("#password").fill(pass);
            await this.page.locator("#login-button").click();
         });

   

         Then('verify error message is displayed', async function () {
           console.log(await this.page.locator("h3[data-test='error']").textContent())
           await expect(this.page.locator("h3[data-test='error']")).toContainText("Epic sadface")
         });

