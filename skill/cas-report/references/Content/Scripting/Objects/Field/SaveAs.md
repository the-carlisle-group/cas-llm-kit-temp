# SaveAs
Save the value to a text file. Data will be formatted according to the Format property.

### Syntax
`Field.SaveAs savePath`

### Argument
savePath - CharString

### Result
N/A

### Example

```
CRS ← CasSession.GetCurrentFile ''
LID ← CRS.GetField 'LOANID'
LID.SaveAs 'c:\temp\LID.txt'
```
