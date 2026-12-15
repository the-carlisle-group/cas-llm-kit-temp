# GetActiveSheetPageCount
Get number of pages that will be printed from the active sheet.

It is possible the number will be greater than Excel would determine if the default Print method was used. The page count is calculated using Excel page breaks, therefore any empty page will count.

### Syntax
`ExcelFile.GetActiveSheetPageCount emptyString`

### Arguments
emptyString

### Result
Numeric

### Example

```
rs ← CasSession.GetCurrentFile '' 
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report' 
rep ← rs.RunCASReport item 'ExcelFile' 0 
fr ← rep.GetActiveSheetPageCount ''
fr.Show ''
```
