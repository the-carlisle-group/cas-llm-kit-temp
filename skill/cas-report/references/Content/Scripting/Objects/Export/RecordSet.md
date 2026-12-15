# RecordSet
Set export data.

### Syntax
`CrossTab.RecordSet  ← data`

### Argument
data - RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
exi ← rs.GetItem '\CAS Items\FNMA Export'
exp ← Export.New ''
exp.ExportLayout ← exp
exp.FileName ← 'c:\temp\export.xlsx'
exp.RecordSet ← rs
exp.Execute ''
```
