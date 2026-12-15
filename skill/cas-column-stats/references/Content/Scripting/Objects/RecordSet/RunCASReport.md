# RunCASReport
Run existing CAS report objects into any of the supported output formats:

Output|Result Object
--|--
HTML|Report
PDF|Report
Excel|Report
ExcelFile|ExcelFile

Field Compare report supports Excel and ExcelFile outputs.

Result object for HTML, PDF and Excel is a Report object. You can save the raw file by using the Report.SaveAs method. It is very important that the appropriate file extension is used when saving.

The report attempts to evaluate Local Selection Criteria set in report properties. *It's highly advised that any Selection settings be removed and RecordSets with only the required data be used.*

The method will fail if the report item expects a Page Layout or Calculation Table items that are not part of the RecordSet object. Use the SetTemplate method to copy over all CAS objects into the RecordSet instance.

### Syntax
`RecordSet.RunCASReport itemObject outputType [editsDetails]`

### Arguments
item - CAS Object

> Report object resulting from CasItems.GetItem

outputType - CharString

> HTML, PDF, Excel or ExcelFile.

[editsDetails] - Boolean

> Generate EditSet details sheets


### Result
Report|ExcelFile

### Example

```
RS ← CasSession.GetCurrentFile ''
item ← RS.GetItem '\Reports\MLP Report'
outType ← CharString.New 'Excel'
detail ← Boolean.New 0
rep ← RS.RunCASReport item outType detail
outFile ← CharString.New 'c:\temp\report.xlsx'
rep.SaveAs outFile
```

### Example

```
RS ← CasSession.GetCurrentFile ''
item ← RS.GetItem '\Reports\MLP Report'
rep ← RS.RunCASReport item 'ExcelFile' 0
rep.Show ''
```
