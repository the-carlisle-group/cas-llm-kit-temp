# SetRangeMergeCells

Set whether a range is merged.

### Syntax
`ExcelFile.SetRangeMergeCells range flag`

### Arguments
range - CharString

>A valid Excel range string.

flag - Boolean

>Use 1 to merge cells and 0 to unmerge.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
R ← XL.Put 'A1' 'This is a test'
B ← Boolean.New 1
R ← CharString.New 'A1:E5'
XL.SetRangeMergeCells R B
XL.MakeVisible 1
```
