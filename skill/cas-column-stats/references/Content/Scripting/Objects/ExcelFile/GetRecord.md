# GetRecord

This method returns a Record object created from single-cell named ranges. It takes an empty '' argument.

The values are internally represented as CharString, Numeric, and DateStamp before being assigned to a Record object. Invalid incoming Excel values are converted to the default values for those types.

<b>Invalid dates, or 0 in a date cell, are converted to 19010101.</b>

### Syntax
`ExcelFile.GetRecord emptyString`

### Arguments
emptyString

### Result
Record

### Example
```
REC ← XL.GetRecord ''
```
