# IndexOf

Returns a Numeric object with the zero-based index of the first match of a date inside the DateList. If the date does not exist, the value equals the count of the DateList. 

### Syntax
`DateList.IndexOf date`

### Argument
date - DateStamp

### Result
Numeric

### Example

```
DL ← DateList.New 20250102 20250104 20250112 20250105 20250112
N ← DL.IndexOf 20250104
N.Show ''
```
