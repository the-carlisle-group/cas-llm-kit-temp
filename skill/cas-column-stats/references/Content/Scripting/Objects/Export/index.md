
# Export
Exports data to a file.

### Example

```
rs ← CasSession.GetCurrentFile ''
exi ← rs.GetItem '\CAS Items\FNMA Export'
exp ← Export.New ''
exp.ExportLayout ← exi
exp.FileName ← 'c:\temp\export.xlsx'
exp.RecordSet ← rs
exp.Execute ''
```
