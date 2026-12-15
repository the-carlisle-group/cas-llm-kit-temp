# SetRangeBackgroundColor
Set border colors.

### Syntax
`ExcelFile.SetRangeBackgroundColor range color`

### Arguments
range - CharString

color - CharString|Numeric

> Color Name, Hex or Excel Index

### Result
N/A

### Example
```
xl.SetRangeBackgroundColor 'A2:E2' '#FFFFCC'
xl.SetRangeBackgroundColor 'A3:E3' 28
xl.SetRangeBackgroundColor 'A4:E4' 'red'
xl.SetRangeBackgroundColor 'A5:E5'(Numeric.New 46)
xl.SetRangeBackgroundColor 'A7:E7'(CharString.New '#90EE90')
xl.SetRangeBackgroundColor 'A8:E8'(CharString.New 'LightGreen')
```
