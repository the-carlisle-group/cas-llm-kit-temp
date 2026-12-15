# NoneIn

Check if none of the numbers in the argument NumericList exist in the current NumericList.

### Syntax
`NumericList.NoneIn numericList`

### Argument
numericList - NumericList

### Result
Boolean

### Example

```
nl1 ← NumericList.New 1 2 3 4 5
nl2 ← NumericList.New 6 7 8
b ← nl1.NoneIn nl2
b.Show ''
```
