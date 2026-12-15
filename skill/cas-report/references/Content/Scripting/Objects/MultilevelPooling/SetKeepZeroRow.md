# SetKeepZeroRow
Allow empty rows to be included in the Multilevel Pooing results.

### Syntax
`MultilevelPooling.SetKeepZeroRow flag`

### Argument
flag - Boolean

>Value|Result
>--|--
>1|Include
>0|Omit

### Result
N/A

### Sample

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange
mlp.SetKeepZeroRow 1 
rep ← mlp.Execute ''
```
