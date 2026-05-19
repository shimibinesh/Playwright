const ExcelJS=require('exceljs')//importing ExcelJS;to install ExcelJS-->npm ExcelJs --install
async function writeExcelFile(filepath,searchvalue,changevalue) {
 const workbook=new ExcelJS.Workbook();//create workbook object//To get workbook,ExcelJS has to be downloaded and imported.
  await workbook.xlsx.readFile(filepath)//to read excel file
  const worksheet=workbook.getWorksheet('Sheet1')//to get the worksheet
  const output=await readExcelFile(worksheet,searchvalue)//calling readExcelFile
  //const cell=worksheet.getCell(output.row,output.col)
  const cell=worksheet.getCell(output.row,output.col+1)
  //cell.value="Shimi";
  cell.value=changevalue;

  await workbook.xlsx.writeFile(filepath)//to save the file

}
async function readExcelFile(worksheet,searchvalue) {
    let output={row:-1,col:-1}//initially empty;here creating an object output 
    worksheet.eachRow((row,rownumber)=>{
    row.eachCell((cell,colnumber)=>{
       // console.log(cell.value) //print complete excel sheet.
       if(cell.value===searchvalue){
        output.row=rownumber;
        output.col=colnumber;
       } 
    })
  })
  return output;
}
//readExcelFile()
//writeExcelFile('C:/Users/kbbin/Downloads/Obsqura Testing.xlsx',"Airi Satou","TestEngineer")
module.exports={ writeExcelFile,readExcelFile };