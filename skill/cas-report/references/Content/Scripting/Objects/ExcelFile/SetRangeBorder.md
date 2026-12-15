# SetRangeBorder
Set border details for an Excel range.

Valid settings

- Location
- Color
- ColorIndex
- Weight
- LineStyle

#### Location
Bottom, Left, Right and Top

##### Color
Hex color code definition

##### ColorIndex
Integer representing a predefined color. See help link.

##### Weight
Hairline, Thin, Medium or Thick

##### LineStyle
Continuous, Dash, DashDot, DashDotDot, Dot, Double, SlantDashDot, None


[MSDN help](https://msdn.microsoft.com/en-us/library/microsoft.office.interop.excel.border.weight.aspx)

### Syntax
`ExcelFile.SetRangeBorder range bordersDefinition`

### Arguments
range - CharString

bordersDefinition - StringList

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile '' 
rs ← rs.Select 'first 300' '' 
xl ← ExcelFile.New '' 
xl.PutRecordSet rs 
rr ← xl.ToRowRanges xl.GetUsedRange ''
range ← xl.GetUsedRange ''
def ←StringList.New ''
def.Add CharString.New 'Location=Bottom,Weight=Medium'
def.Add CharString.New 'Location=Top,Weight=Medium'
def.Add CharString.New 'Location=Left,Weight=Medium'
def.Add CharString.New 'Location=Right,Weight=Medium'
xl.SetRangeBorder range def
xl.Show ''
```
