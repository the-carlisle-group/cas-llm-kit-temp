# SomeIn
Check if some of the items in one list exist in the other.

### Syntax
`StringList.SomeIn list`

### Argument
list - StringList

### Result
Boolean

### Example

```
SL1 ← StringList.New 'one,three'
SL2 ← StringList.New 'one,two,three'
B ← SL1.SomeIn SL2
```
