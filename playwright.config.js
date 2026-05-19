const config=({
  testDir:"./tests",
  timeout:60*1000,//waiting 40s time and then throwing error
  expect:{
    timeout:30*1000//waiting for the assertion check
  },
  reporter:'html',
  use:{
    browserName:'chromium',
    headless:false
},
})
module.exports=config//without this playwright won't actually see the settings when we run the tests