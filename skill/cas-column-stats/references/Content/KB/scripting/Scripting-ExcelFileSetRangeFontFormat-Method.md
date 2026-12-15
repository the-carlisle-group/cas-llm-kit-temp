# Scripting ExcelFile.SetRangeFontFormat method details

The ExcelFile.SetRangeFontFormat takes two arguments. The first is a CharString object instance with the range that formatting will be applied. The second is a CharString instance of comma separated name-value property pairs.

## Available options as of CAS 6.0.381

| Property | Value | Description | Link |
|----------|-------|-------------|------|
| Background | {Integer} | Background color index | [MSDN Link](https://msdn.microsoft.com/en-us/library/office/ff840443.aspx) |
| Bold | True, False | | |
| ColorIndex | Hex String | Font hex color code | |
| Italic | True, False | | |
| Name | {Character String} | Font name | |
| Size | {Integer} | | |
| Strikethrough | True, False | | |
| Subscript | True, False | | |
| Underline | True, False | | |
| VerticalAlignment | xlBottom, xlCenter, xlDistributed, xlJustify, xltop | | [MSDN Link](https://msdn.microsoft.com/en-us/library/office/ff839023.aspx) |
| HorizontalAlignment | xlCenter, xlDistributed, xlJustify, xlLeft, xlRight | | [MSDN Link](https://msdn.microsoft.com/en-us/library/office/ff196701.aspx) |
| BackgroundColor | Hex String | Background hex color code | |

## Example:

```apl
CS ← CharString.New  'Text to format'
XL ← ExcelFile.New ''
RANGE ← XL.Put 'C5' CS 
FMT ← CharString.New 'Background=3,Bold=True,Italic=True,Name=Arial Black,Size=20,ColorIndex=10'
XL.SetRangeFontFormat RANGE FMT
XL.MakeVisible 1
```
