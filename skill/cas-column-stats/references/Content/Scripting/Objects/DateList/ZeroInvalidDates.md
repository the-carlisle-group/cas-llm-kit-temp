# ZeroInvalidDates

Returns a new DateList with all invalid dates replaced by zeros (0).

### Syntax
`DateList.ZeroInvalidDates ''`

### Argument
emptyString

### Result
DateList - a new DateList with invalid dates replaced by 0

### Example

```
DL ← DateList.New 20250101 99999999 20250103 20251301 20250202
DL2 ← DL.ZeroInvalidDates ''
DL2.Show ''
⍝ Displays: 20250101 0 20250103 0 20250202
```
