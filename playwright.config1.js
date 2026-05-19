const { devices } = require("@playwright/test")
const { on } = require("node:cluster")
const { trace } = require("node:console")

const config=({
  testDir:"./tests",
  retries:1,
  workers:3,
  timeout:60*1000,//waiting 60s time and then throwing error
  expect:{
    timeout:30*1000//waiting for the assertion check
  },
  reporter:'html',
 projects:[
  {
    name:'safari',
  use:{
    browserName:'webkit', //for safari
    headless:true,
    screenshot:'on',
    trace:'on'

},
  },
  {
   name:'chrome' ,
   use:{
     browserName:'chromium', //for chrome
    headless:false,//to launch a visible browser window while running the test
    screenshot:'off',//automatic SS are disabled
    trace:'on',//records playwright Trace for every test.
    //viewport:{width:720,height:720}
    //...devices['iPhone 11'],
    ignoreHttpsErrors:true,//to avoid https errors
    Permissions:['geolocation'],//automatically grants the browser permission to access user's location,preventing "Allow Location"pop-ups from interrupting the test flow
    video:'retain-on-failure'//this records a video of the test but only saves it if the test fails.This helps save disk space
   }
  }
 ]
})
module.exports=config//without this playwright won't actually see the settings when we run the tests