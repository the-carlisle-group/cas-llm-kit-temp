
# Import
Imports a file data into a RecordSet.

### Example

```
FN ← CharString.New 'c:\temp\test.xlsx'
SN ← CharString.New 'Sheet2'
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\Scheduled Balances Import'
I ← Import.New ''
I.ImportLayout ← Item
I.ExcelSheetName ← SN
I.FileName ← FN
RS ← I.Execute ''
```
