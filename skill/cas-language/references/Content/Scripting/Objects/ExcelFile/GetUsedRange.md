# GetUsedRange
Return string representation of the used range for the active sheet. 

### Syntax
`ExcelFile.GetUsedRange emptyString`

### Argument
emptyString 

### Result
CharString

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← ExcelFile.New ''
xl.PutRecordSet rs
ur ← xl.GetUsedRange ''
ur.Show ''
```
