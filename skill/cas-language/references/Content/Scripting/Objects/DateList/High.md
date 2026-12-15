# High

Return a DateStamp object with the latest (highest) date value.

**Note:** If the DateList contains invalid dates, High may return an invalid DateStamp. Use HasInvalidDates to check before calling this method.

### Syntax
`DateList.High emptyString`

### Argument
emptyString

### Result
DateStamp

### Example

```
DL ← DateList.New 20250101 20250115 20250103 20250201 20250110
R ← DL.High ''
R.Show ''
```
