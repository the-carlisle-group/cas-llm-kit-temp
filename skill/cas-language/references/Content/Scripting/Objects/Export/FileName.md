# FileName
Override export filepath set in layout. Requires a complete path to destination file.

*Extension must match export file type set in the layout.*

### Syntax
`Export.FileName ← path`
### Arguments
path - CharString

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
