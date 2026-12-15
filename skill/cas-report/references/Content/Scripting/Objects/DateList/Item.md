# Item

Returns a DateStamp object containing the Nth date (zero-based index).

### Syntax
`DateList.Item index`

### Argument
index - Numeric (integer, zero-based)

### Result
DateStamp

### Example

```
DL ← DateList.New 20250101 20250102 20250103 20250104
D ← DL.Item 2
D.Show ''
```
