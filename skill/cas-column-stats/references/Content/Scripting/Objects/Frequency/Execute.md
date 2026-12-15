# Execute
Method computes the frequencies and returns a RecordSet object.

### Syntax
`Frequency.Execute emptyString `

### Argument
emptyString 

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
```
