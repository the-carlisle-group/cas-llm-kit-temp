# SaveAs
This method saves the file under a new name.

The method forwards the SaveAs request to Excel itself, which may present a popup asking for an action if the file is already open.

![](../../../../images/fileexists_action_request_from_excel.png)


### Syntax
`ExcelFile.SaveAs path`

### Argument
path - CharString

> New file path

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile '' 
item ← rs.GetItem '\CAS Items\CAS Report\Sample CAS Report' 
rep ← rs.RunCASReport item 'ExcelFile' 0 
rep.SaveAs 'c:\temp\reports\myreport2.xlsx'⌈
```
