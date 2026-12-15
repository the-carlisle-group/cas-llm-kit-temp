# NoneIn
Check if none of the items in one list exist in the other.

### Syntax
`StringList.NoneIn list`

### Argument
list - StringList

### Result
Boolean

### Example

```
SL1 ← StringList.New 'one,two,three'
SL2 ← StringList.New 'one,two'
B ← SL1.NoneIn SL2

SL1 ← StringList.New 'one,three'
SL2 ← StringList.New 'four,five,six'
B ← SL1.NoneIn SL2
```
