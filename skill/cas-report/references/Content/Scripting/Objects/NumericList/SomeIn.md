# SomeIn

Check if any of the numbers in the argument NumericList exist in the current NumericList.

### Syntax
`NumericList.SomeIn numericList`

### Argument
numericList - NumericList

### Result
Boolean

### Example

```
nl1 ← NumericList.New 1 2 3 4 5
nl2 ← NumericList.New 5 6 7
b ← nl1.SomeIn nl2
b.Show ''
```
