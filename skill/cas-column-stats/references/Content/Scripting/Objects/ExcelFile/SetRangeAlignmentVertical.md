# SetRangeAlignmentVertical

Set vertical range alignment.

### Syntax
`ExcelFile.SetRangeAlignmentVertical range alignment`

### Arguments
range - CharString

>A valid Excel range string.

alignment - CharString

>Vertical alignment setting. Valid values are Top, Bottom, Center, Justify, or Distributed.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
XL.SetRangeAlignmentVertical 'B1' 'Bottom'
```
