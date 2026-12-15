# MakeVisible
Makes the Excel session associated with an Excel file visible or invisible.

Visible sessions stay after script execution ends as a desktop session. If the Excel session is invisible, it is closed when the script completes.

### Syntax
`ExcelFile.MakeVisible flag`

### Argument
flag - Boolean

>Value|Result
>--|--
>1|Visible
>0|Invisible

### Result
N/A

### Example

```
XL ← ExcelFile.Open 'c:\temp\workbook.xlsx'
XL.MakeVisible 1
XL.MakeVisible 0
```
