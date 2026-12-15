# Remove
Returns a new DateList without the date at the specified index.

### Syntax
`DateList.Remove index`

### Argument
index - Numeric (zero-based)

### Result
DateList

### Example

```
DL ← DateList.New 20250101 20250102 20250103 20250104 20250105
DL.Show ''

DL2 ← DL.Remove 3
DL2.Show ''
```
