# Print
Print the current sheet to the default printer.

### Syntax
`ExcelFile.Print emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile '' 
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report' 
rep ← rs.RunCASReport item 'ExcelFile' 0 
rep.Print ''
```
