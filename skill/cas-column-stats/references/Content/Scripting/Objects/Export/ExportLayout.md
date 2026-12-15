# ExportLayout
Set CAS Export item to be used as a field layout.

### Syntax
`Export.ExportLayout ← item`
 
### Argument
item

> Object resulting from CasItems.GetItem.

### Example

```
rs ← CasSession.GetCurrentFile ''
exi ← rs.GetItem '\CAS Items\FNMA Export'
exp Export.New ''
exp.ExportLayout ← exp
exp.FileName ← 'c:\temp\export.xlsx'
exp.RecordSet ← rs
exp.Execute ''
```
