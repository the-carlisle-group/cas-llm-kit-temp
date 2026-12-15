# GetInvalidDates

Returns a NumericList containing all invalid dates from the DateList.

### Syntax
`DateList.GetInvalidDates ''`

### Argument
emptyString

### Result
NumericList - contains the invalid date values (as numbers)

### Example

```
DL ← DateList.New 20250101 99999999 20250103 20251301 20250202
NL ← DL.GetInvalidDates ''
NL.Show ''
⍝ Returns 99999999 20251301 (the two invalid dates)
```
