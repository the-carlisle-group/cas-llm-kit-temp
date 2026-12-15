# MoveSheetBefore
Moves the active worksheet before another sheet.

### Syntax
`ExcelFile.MoveSheetBefore beforeSheetName`

### Argument
beforeSheetName - CharString

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile '' 
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report' 
rep ← rs.RunCASReport item 'ExcelFile' 0 
rep.SetActiveSheet 'Sheet3'
rep.MoveSheetBefore 'Sheet1'
```
