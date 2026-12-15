# GetActiveWorkbookName
Return active workbook name.

### Syntax
`ExcelFile.GetActiveWorkbookName emptyString`

### Argument
emptyString

### Result
CharString

### Example

```
rs ← CasSession.GetCurrentFile '' 
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report' 
rep ← rs.RunCASReport item 'ExcelFile' 0 
fr ← rep.GetActiveWorkbookName ''
fr.Show ''
```
