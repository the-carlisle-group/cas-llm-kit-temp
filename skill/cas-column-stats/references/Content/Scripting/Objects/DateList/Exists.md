# Exists
Check if a date value exists in the list.

### Syntax
`DateList.Exists date`

### Argument
date - DateStamp (date value in YYYYMMDD format)

### Result
Boolean

### Example

```
DL ← DateList.New 20250101 20250102 20250103 20250104 20250105
b ← DL.Exists 20250103
b.Show ''

b ← DL.Exists 20259999
b.Show ''
```
