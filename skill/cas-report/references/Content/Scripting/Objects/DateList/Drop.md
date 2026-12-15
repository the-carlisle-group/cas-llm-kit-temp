# Drop

Create a new DateList object without the first # number of dates. If a negative number is used, dates will be dropped from the end.

### Syntax
`DateList.Drop count`

### Argument
count - Numeric (integer)

### Result
DateList

### Example

```
DL ← DateList.New 20250101 20250102 20250103 20250104 20250105
DL ← DL.Drop 3
```
