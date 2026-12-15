# SetRangeFormula

Set a formula for a whole range.

### Syntax
`ExcelFile.SetRangeFormula range formula`

### Arguments
range - CharString

>A valid Excel range string.

formula - CharString

>Formula text to apply to the range.

### Result
N/A

The formula does not automatically expand like dragging a cell in Excel.

### Example

```
RANGE ← CharString.New 'A1'
FORMULA ← CharString.New '=SUM(A2:A30)'
XL.SetRangeFormula RANGE FORMULA
```
