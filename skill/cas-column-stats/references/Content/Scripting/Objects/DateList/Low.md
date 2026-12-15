# Low

Return a DateStamp object with the earliest (lowest) date value.

**Note:** If the DateList contains invalid dates, Low may return an invalid DateStamp. Use HasInvalidDates to check before calling this method.

### Syntax
`DateList.Low emptyString`

### Argument
emptyString

### Result
DateStamp

### Example

```
DL ← DateList.New 20250115 20250101 20250201 20250103
R ← DL.Low ''
R.Show ''
```
