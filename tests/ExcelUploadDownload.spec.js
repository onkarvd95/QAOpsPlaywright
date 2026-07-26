const {test, expect} = require('@playwright/test');

async function writeExcelTest(searchText, replaceText, change, filePath) {

    const ExcelJs = require("exceljs");
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet("Sheet1");

    //calling function read the data in excel
    const readCellPosition = await readExcel(worksheet, searchText);
    const cellPosition = worksheet.getCell(readCellPosition.x, (readCellPosition.y+change.col));

    cellPosition.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {

    let coordinates = { x: -1, y: -1 };

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            //console.log(cell.value);
            if (cell.value === searchText) {
                //  cell.value = 'DF';
                coordinates.x = rowNumber;
                coordinates.y = cellNumber;
            }
        })

    })
    return coordinates;
}

//writeExcelTest("Dragon 14", "700", {row:0, col:2}, "/Users/Onkar V Dabhole/Downloads/exceldownloadTest.xlsx");

test("Test - Excel Upload, Download function along with data assetion", async({page})=> 
    {
        const searchText = "Apple";
        const replaceText = "700" ; 
        await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
        const downloadPromise = page.waitForEvent('download');
        await page.getByRole("button",{name:'Download',exact:true}).click();

        const download = await downloadPromise;
        await download.saveAs("/Users/Onkar V Dabhole/testFiles/download.xlsx");
        writeExcelTest(searchText, replaceText, {row:0, col:2}, "/Users/Onkar V Dabhole/testFiles/download.xlsx");
        await page.locator("#fileinput").click();
        await page.locator("#fileinput").setInputFiles("/Users/Onkar V Dabhole/testFiles/download.xlsx");
        await page.locator("#cell-4-undefined").first().waitFor({state:"visible"});
        
        //await page.pause();
        const searchTextLocator = await page.getByText(searchText);
        const desiredRow = await page.getByRole("row").filter({has:searchTextLocator});
        await expect(desiredRow.locator("#cell-4-undefined")).toContainText(replaceText);
        

});