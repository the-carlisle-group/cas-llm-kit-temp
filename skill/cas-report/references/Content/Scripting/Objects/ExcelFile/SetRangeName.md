# SetRangeName

Define a named range.

### Syntax
`ExcelFile.SetRangeName range name`

### Arguments
range - CharString

>A valid Excel range string.

name - CharString

>Name to assign to the range.

### Result
N/A

### Example

```
XL ← ExcelFile.New ''
R ← XL.Put 'A1' 'This is a test'
XL.SetRangeName R 'MYRANGE'
XL.MakeVisible 1
```
