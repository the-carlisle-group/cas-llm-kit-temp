# ExportLayoutToExcel

The method will export an assinged ImportLayout value to an ExcelFile object with three sheets.

### Example

```
RS ← CasSession.GetCurrentFile ''
CI ← CasItems.New ''
RSI ← CI.GetRecordSet ''
IMP ← Import.New ''
IMP.ImportLayout ← RS.GetItem 'New Import'
XL ← IMP.ExportLayoutToExcel ''
XL.MakeVisible 1
```
