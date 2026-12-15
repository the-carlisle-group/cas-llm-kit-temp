# SetRangeAlignmentHorizontal

Set horizontal range alignment.

### Syntax
`ExcelFile.SetRangeAlignmentHorizontal range alignment`

### Arguments
range - CharString

>A valid Excel range string.

alignment - CharString

>Horizontal alignment setting. Valid values are Left, Right, Center, Justify, or Distributed.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetRangeAlignmentHorizontal 'B3' 'Left'
```
