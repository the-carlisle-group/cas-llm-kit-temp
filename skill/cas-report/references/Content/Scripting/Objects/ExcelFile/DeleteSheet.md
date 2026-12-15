# DeleteSheet
Deletes specified sheet.

Note that deleting a sheet can change the active sheet.

### Syntax
`ExcelFile.DeleteSheet name`

### Arguments
name - CharString

### Result
N/A

### Example

```
XL ← ExcelFile.New 'c:\temp\temp.xlsx'
XL.DeleteSheet 'Loans'
```
