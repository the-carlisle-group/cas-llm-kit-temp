# Drop

Create a new NumericList without the first N numbers. If a negative number is provided, numbers will be dropped from the end.

### Syntax
`NumericList.Drop count`

### Argument
count - Numeric (integer, positive to drop from start, negative to drop from end)

### Result
NumericList

### Example

```
NL ← NumericList.New 1 2 3 4 5
NL ← NL.Drop 3
```
