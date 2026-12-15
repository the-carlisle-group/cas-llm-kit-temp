# AllIn

Returns a Boolean with 1 if all dates in one DateList exist in the other.

### Syntax
`DateList.AllIn dateList`

### Argument
dateList - DateList

### Result
Boolean

### Example

```
DL1 ← DateList.New 20250101 20250102 20250103
DL2 ← DateList.New 20250101 20250102 20250103 20250104 20250105
R ← DL1.AllIn DL2
R.Show ''
```
