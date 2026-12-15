
# ReadExcelSheet
Read data from an Excel worksheet and return as a RecordSet.

- Uses a standalone parser; no Excel installation required.
- Only supports .xlsx files (Excel 2007 and later); .xls files are not supported.
- Password-protected workbooks are not supported.
- All fields are imported as Text type regardless of the original Excel data type.
- The first row of the sheet is used for field (header) names.
- Field names are automatically normalized to valid CAS field names (special characters removed).
- If the sheet name is an empty string, the active sheet in the workbook is read.
- Field titles and descriptions are set to match the field names.

### Syntax
`Shell.ReadExcelSheet filePath sheetName`

### Arguments
filePath - CharString

  >Full path to the Excel workbook file (.xlsx only).

sheetName - CharString

  >Name of the worksheet to read. Use empty string ('') to read the active sheet.

### Result
RecordSet

### Example

```
⍝ Read the active sheet
rs ← Shell.ReadExcelSheet 'C:\Data\Loans.xlsx' ''

⍝ Read a specific sheet by name
rs ← Shell.ReadExcelSheet 'C:\Data\Loans.xlsx' 'AllLoans'
```
