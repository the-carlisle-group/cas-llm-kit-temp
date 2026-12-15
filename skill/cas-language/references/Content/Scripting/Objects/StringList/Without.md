# Without
Exclude all items in list that appear in the second list.

### Syntax
`StringList.Without list`

### Argument
list - StringList

### Result
StringList


### Example

```
SL ← StringList.New 'One' 'Two' 'Three' 'Four'
SL2 ← StringList.New 'One'  'Three'
SL3 ← SL.Without SL2
```
