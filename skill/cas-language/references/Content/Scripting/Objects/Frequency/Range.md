# Range
Define a Range object for numeric and date fields.

### Syntax
`Frequency.Range ← range`

### Argument
range - Range

### Result
N/A

### Example

```
 RS←CasSession.GetCurrentFile ''
 CS←RS.GetItem '\System Folders\Column Statistics\Sample'

 RG←Range.New ''
 RG.Field←RS.GetField 'LTV'
 RG.LowerLimit←50
 RG.UpperLimit←120
 RG.Increment←10

 F←Frequency.New ''
 F.RecordSet←RS
 F.ColStats←CS
 F.Range←RG
 F.Field←'LTV'
 FRS←F.Execute ''
 FRS.Show ''
 ```
