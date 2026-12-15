# AllIn

Check if all numbers in the argument NumericList exist in the current NumericList.

### Syntax
`NumericList.AllIn numericList`

### Argument
numericList - NumericList

### Result
Boolean

### Example

```
nl1 ← NumericList.New 1 2 3 4 5 6
nl2 ← NumericList.New 2 4 6
b ← nl1.AllIn nl2
b.Show ''
```
