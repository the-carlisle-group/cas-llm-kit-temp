# SetWorkbookViewType

Set workbook view type.

### Syntax
`ExcelFile.SetWorkbookViewType view`

### Arguments
view - CharString

>Valid values are "PageBreak", "PageView", or "Normal".

### Result
N/A

### Example
```
XL ← ExcelFile.New ''
XL.SetWorkbookViewType 'PageBreak'
```
