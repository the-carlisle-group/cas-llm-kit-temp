
# DataTableToRecordSet
Get CAS file Data Table.

### Syntax
`CasItems.DataTableToRecordSet emptyString`

### Arguments
emptyString

### Result
RecordSet

### Example

```
Item ← Items.GetItem '\System Folders\Data Tables\YIELD'
DT ← CasSession.DataTableToRecordSet Item
```
