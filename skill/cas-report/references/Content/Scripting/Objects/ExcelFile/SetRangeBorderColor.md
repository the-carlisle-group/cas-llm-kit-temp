# SetRangeBorderColor
Set border colors.

### Syntax
`ExcelFile.SetRangeBorderColor range color type`

### Arguments
range - CharString

color - CharString|Numeric

> Color Name, Hex or Excel Index

type - Numeric

> Type|Description
> --|--
> 0|Edge Borders
> 1|Inner Horizontal
> 2|Inner Vertical

### Result
N/A

### Example
```
def←StringList.New ''
def.Add CharString.New 'Location=Bottom,Weight=Medium'
def.Add CharString.New 'Location=Top,Weight=Medium'
def.Add CharString.New 'Location=Left,Weight=Medium'
def.Add CharString.New 'Location=Right,Weight=Medium'
xl.SetRangeBorder 'A2:E8'def
xl.SetRangeBorderColor 'A2:E8' 'green' 0
xl.SetRangeBorderColor 'A2:E8' '#ff0000' 1
xl.SetRangeBorderColor 'A2:E8' 28 2
```
