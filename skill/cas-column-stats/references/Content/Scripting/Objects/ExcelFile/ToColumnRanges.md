# ToColumnRanges

Convert a CharString object with a range spanning multiple columns into a StringList object containing a value with a range for each column of the original range.

### Syntax
`ExcelFile.ToColumnRanges range`

### Arguments
range - CharString

>A valid Excel range string.

### Result
StringList

### Example
```
XL ← ExcelFile.New ''
RS ← CasSession.GetCurrentFile ''
RANGE ← XL.Put 'B2' RS
COL_RANGES ← XL.ToColumnRanges RANGE
```
