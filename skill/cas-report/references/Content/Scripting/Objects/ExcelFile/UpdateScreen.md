# UpdateScreen
Disable or enable screen updating while working with a hidden Excel session. Disabling the update can drastically enhance performance between CAS and Excel. Care should be taken to trap any errors and enable screen updating before the script is done!

### Syntax
`ExcelFile.PutRecordSet rs`

### Argument
enabled - Boolean

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
xl ← ExcelFile.New ''
xl.UpdateScreen 0
xl.Put rs
xl.UpdateScreen 1
xl.Show ''
```
