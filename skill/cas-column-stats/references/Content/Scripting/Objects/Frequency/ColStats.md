# ColStats
Specify a Column Statistics item from a CAS file or RecordSet.

Default *Count* will be used if ColStats is not set.

### Syntax
`Frequency.ColStats ← itemObject`

### Argument
itemObject 

> Object resulting from CasItems.GetItem

### Result
N/A

### Example

```
RS←CasSession.GetCurrentFile ''
CS←RS.GetItem '\System Folders\Column Statistics\Sample'
F←Frequency.New ''
F.RecordSet←RS
F.ColStats←CS
F.Field←CharString.New 'STATE'
FRS←F.Execute ''
FRS.Show ''

⍝ Or with default COUNT ColStats starting with CAS 7.0.375
F←Frequency.New ''
F.RecordSet←CasSession.GetCurrentFile ''
F.Field←'STATE'
FRS←F.Execute ''
FRS.Show ''
```
