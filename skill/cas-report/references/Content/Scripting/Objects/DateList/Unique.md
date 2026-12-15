# Unique

Returns a DateList with only unique dates.

### Syntax
`DateList.Unique emptyString`

### Argument
emptyString

### Result
DateList

### Example

```
DL ← DateList.New 20250101 20250102 20250101 20250103 20250102
DL2 ← DL.Unique ''
DL2.Show ''
```
