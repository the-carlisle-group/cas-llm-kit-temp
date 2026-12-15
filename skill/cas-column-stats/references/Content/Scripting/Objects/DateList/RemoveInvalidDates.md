# RemoveInvalidDates

Returns a new DateList with all invalid dates removed.

### Syntax
`DateList.RemoveInvalidDates emptyString`

### Argument
emptyString

### Result
DateList - a new DateList with invalid dates removed

### Example

```
DL ← DateList.New 20250101 99999999 20250103 20251301 20250202
DL2 ← DL.RemoveInvalidDates ''
DL2.Show ''
⍝ Displays: 20250101 20250103 20250202 (invalid dates removed)
```
