# SomeIn

Returns a Boolean with 1 if any of the dates in one DateList exist in the other.

### Syntax
`DateList.SomeIn dateList`

### Argument
dateList - DateList

### Result
Boolean

### Example

```
DL1 ← DateList.New 20250101 20250102 20250103
DL2 ← DateList.New 20250103 20250104 20250105
R ← DL1.SomeIn DL2
R.Show ''
```
