# Drop
Drop first # number of characters. If a negative number is used, the items will be dropped from the end.

### Syntax
`CharString.Drop count`

### Arguments
count - Numeric

> Positive Integer drop from beginning.
> 
> Negative Integer drop from end.

### Result
CharString

### Example

```
CS ← CharString.New 'abcdefg'
CS1 ← CS.Drop 2
CS2 ← CS.Drop (-3)
```
