# Union
Return a list with items from a second list that did not exist in the original list.

### Syntax
`StringList.Union list`

### Argument
list - StringList

### Result
StringList


### Example

```
SL ← StringList.New 'One' 'Two' 'Three' 'Four'
SL2 ← StringList.New 'One' 'Five' 'Three'
SL3 ← SL.Union SL2
```
