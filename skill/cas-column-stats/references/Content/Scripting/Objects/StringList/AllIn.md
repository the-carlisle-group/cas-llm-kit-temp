# AllIn
Check if all items in one list exist in the other.

### Syntax
`StringList.AllIn list`

### Argument
list - StringList

### Result
Boolean

### Example

```
SL1 ← StringList.New 'one,two,three'
SL2 ← StringList.New 'one,two,three'
B ← SL1.AllIn SL2

SL1 ← StringList.New 'one,three'
SL2 ← StringList.New 'one,two,three'
B ← SL1.AllIn SL2
```
