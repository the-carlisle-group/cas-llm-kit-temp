# SetRangeWrapText
Set text wrapping for a cell range.

### Syntax
`ExcelFile.SetRangeWrapText range flag`

### Arguments
range - CharString

flag - Boolean

### Result
N/A

### Example

```
XLExp←ExcelFile.New '' 
XLExp.Put 'A2' 'This is my sample data.'
XLExp.SetRangeWrapText 'A2' 1
XLExp.Put 'D4' 'This is my sample data.'
XLExp.SetRangeWrapText (CharString.New 'D4')( Boolean.New 1)
XLExp.Show '' 
```
