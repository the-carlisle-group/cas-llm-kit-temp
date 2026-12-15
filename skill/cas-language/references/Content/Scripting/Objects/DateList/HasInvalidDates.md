# HasInvalidDates

Check if the DateList contains any invalid dates.

### Syntax
`DateList.HasInvalidDates ''`

### Argument
emptyString

### Result
Boolean - true if any dates in the list are invalid, false otherwise

### Example

```
DL ← DateList.New 20250101 99999999 20250103 20251301
b ← DL.HasInvalidDates ''
b.Show ''
⍝ Returns 1 (true) because 99999999 and 20251301 are invalid dates
```
