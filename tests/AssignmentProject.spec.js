/*const {test,expect} = require("@playwright/test")
const excel=require("../Exceldemo")
test('TableDataHandling',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:'TABLE'}).click()
    await page.getByRole("link",{name:'Table Data Download'}).click()
    const downloadPromise=page.waitForEvent('download');//listner
    await page.getByRole("button",{name:'Excel'}).click()//triggers the actual download
    const download=await downloadPromise;//it waits for the download process in the previous step to complete and stores the download object
    const fileName=download.suggestedFilename();//gets the original name of the file as suggested by the website
    await download.saveAs(`C:/Users/kbbin/Downloads/${fileName}`);
    await excel.writeExcelFile(`C:/Users/kbbin/Downloads/${fileName}`,"Airi Satou","Tester")//to save the downloaded data in to specific local path.
    await page.goto("https://tiiny.host/")
   const UploadPath=`C:/Users/kbbin/Downloads/${fileName}`
   await page.setInputFiles('input[type="file"]',UploadPath)
   //const emailInput=page.locator('input[name="email"]')
   const emailInput=page.getByPlaceholder('Email');
   await emailInput.waitFor({state:'visible',timeout:10000})
   //await emailInput.fill('shimibinesh1@gmail.com')
   const dynamicEmail=`shimi_${Date.now()}@gmail.com`
   await emailInput.fill(dynamicEmail)
   console.log(dynamicEmail)
   await page.getByRole('button',{name:'Continue'}).click()
   await expect(page.locator('text=is nearly live...')).toBeVisible()


  




    /*
    page.on('dialog',async dialog=>{ //telling playwright's process to start listening.This doesnot stop the code.it just registers a background task.
        console.log(dialog.message())
        await dialog.accept()
        })
        await page.locator(".btn.btn-warning").click()//when we start the click,browser receives the click.alert pops up.There is n interction.Browser broadcast a message:"Hey,I just opened a dialogue".Playwright hears that message and immediately executes dialog.accept() code.

        await page.getByRole("link",{name:'others'}).hover()
        await page.goto('https://demoqa.com/frames')
        
        const framepage=page.frameLocator("#frame1")
        console.log(await framepage.locator("#sampleHeading").textContent())
        await expect(page.frameLocator("#frame1").locator("#sampleHeading")).toHaveText("This is a sample page")

        await page.pause()

})
*/