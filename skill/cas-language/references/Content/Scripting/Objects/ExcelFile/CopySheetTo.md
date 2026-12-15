# CopySheetTo
Copy worksheet from one Excel file to another.

The active sheet of file 1 is placed after the active sheet of file 2. The last copied sheet becomes the active sheet.

*A Domain Error will be given if the two CAS ExcelFile objects are not running in the same Windows Excel process. `RecordSet.RunCASReport item 'ExcelFile' 0` generates different sessions as a process safety precaution.*

### Syntax
`ExcelFile.CopySheetTo xl`

### Argument
xl - ExcelFile

### Result
N/A

### Example

```
XL1 ← ExcelFile.Open 'c:\temp\workbook1.xlsx'
XL2 ← ExcelFile.Open 'c:\temp\workbook2.xlsx'
XL1.CopySheetTo XL2
```
