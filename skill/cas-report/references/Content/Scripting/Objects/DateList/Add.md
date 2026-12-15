# Add
Add new date to the end of the DateList. The result is a Numeric object with the position of the new item.

### Syntax
`DateList.Add date`

### Argument
date - DateStamp

### Result
Numeric

### Example

```
DL ← DateList.New 20250101 20250102
DL.Add 20250103
P ← DL.Add 20250110
DL.Add 20250112
P.Show 'Position of 20250110'
```
