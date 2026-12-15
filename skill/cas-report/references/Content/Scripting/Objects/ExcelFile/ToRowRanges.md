# ToRowRanges
Convert a range text representation (A1:B5) that spans multiple rows into a StringList with a range value of each row.

### Syntax
`ExcelFile.ToRowRanges range`

### Arguments
CharString - Text range representation

### Result
StringList

### Example

```
XL ← ExcelFile.New ''
RS ← CasSession.GetCurrentFile ''
RANGE ← XL.Put 'B2' RS
COL_RANGES ← XL.ToRowRanges RANGE
```
