# CatEach
Concatenate to each value of the StringList. 

You can concatenate using a CharString object, single item StringList, or a StringList with the same value count as the original StringList.

### Syntax
`StringList.CatEach data`

### Argument
data - CharString|StringList

### Result
StringList

### Example

```
SL1 ← StringList.New 'one,two,three'
C ← CharString.New 'TEXT'
SL1.CatEach C
```
