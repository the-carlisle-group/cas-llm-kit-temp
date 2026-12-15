# NoneIn

Returns a Boolean with 1 if none of the dates in one DateList exist in the other.

### Syntax
`DateList.NoneIn dateList`

### Argument
dateList - DateList

### Result
Boolean

### Example

```
DL1 ← DateList.New 20250601 20250602 20250603
DL2 ← DateList.New 20250101 20250102 20250103
R ← DL1.NoneIn DL2
R.Show ''
```
