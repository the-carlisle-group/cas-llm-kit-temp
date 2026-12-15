# ClearContents
Clears contents of a specified range.

### Syntax
`ExcelFile.ClearContents range`

### Argument
range - CharString

### Result
N/A

### Example

```
RG ← CharString.New 'A1:B5'
XL ← ExcelFile.Open 'c:\temp\file.xlsx'
XL.ClearContents RG
```
