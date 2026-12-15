# SetRangeFontFormat
Set font style for a range of cells.

Style Options

Property|Value|Description
--|--|--
Color|Hex, Name or Index|Font hex color code
BackgroundColor|Hex, Name or Index|Background hex color code
Italic|True or False|
Name|{Character String}|Font name
Size|{Integer}|
Strikethrough|True or False|
Subscript|True or False|
Underline|True or False|
VerticalAlignment|xlBottom, xlCenter, xlDistributed, xlJustify, xlTop|
HorizontalAlignment|xlCenter, xlDistributed, xlJustify, xlLeft, xlRight|
ColorIndex|{Integer}|Set predefined color by index
Background|{Integer}|Background color index
Bold|True or False|

### Syntax
`ExcelFile.SetRangeFontFormat range style`

### Arguments
range - CharString

> Cell range definition. I.e. A3:B6

style - CharString

>Comma-separated list of name/value pairs defining style properties.

### Result
N/A

### Example

```
CS ← CharString.New  'Text to format'
XL ← ExcelFile.New ''
RANGE ← XL.Put 'C5' CS
FMT ← CharString.New 'Background=3,Bold=True,Italic=True,Name=Arial Black,Size=20,ColorIndex=10'
XL.SetRangeFontFormat RANGE FMT

FMT←CharString.New 'Color=#ff0000,Background=green,Bold=True,Italic=True,Name=Arial Black,Size=20'
XL.SetRangeFontFormat RANGE FMT

XL.Show ''
```
