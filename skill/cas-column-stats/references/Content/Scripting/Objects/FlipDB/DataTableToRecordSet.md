# DataTableToRecordSet

Return a CAS RecordSet from a FlipDB DataTable object.

>**Note:** This method works with FlipDB DataTable objects, not CAS DataTable objects.

### Syntax
`FlipDB.DataTableToRecordSet dt`

### Argument
dt - DataTable (FlipDB)

### Result
RecordSet

### Example

```
fi←#.CAS.WIZ.FlipDB.StartInstance projectPath
db←fi.OpenDatabase 'SandP'
tbl←db.GetTable 'SP'
dtb←tbl.ToDataTable ''
rs ← FlipDB.DataTableToRecordSet dt
```
