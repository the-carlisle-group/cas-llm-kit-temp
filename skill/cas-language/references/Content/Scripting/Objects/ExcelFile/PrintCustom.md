# PrintCustom
Print page range to a specific printer. 

### Syntax
`ExcelFile.PrintCustom from to name`

### Arguments
from - Numeric

> From page number

to - Numeric

> To page number

name - CharString

> Printer name

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile '' 
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report' 
rep ← rs.RunCASReport item 'ExcelFile' 0 
rep.PrintCustom 1 5 'My Printer'
```
