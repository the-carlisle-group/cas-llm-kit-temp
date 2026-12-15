# AppendEach
Append a value to each item of the StringList. You can append using a CharString object, single item StringList, or a StringList with the same value count as the original StringList.

### Syntax
`StringList.AppendEach data`

### Argument
data - CharString|StringList

### Result
StringList

### Example

```
SL1 ← StringList.New 'one,two,three'
C ← CharString.New 'TEXT'
SL1.AppendEach C
```
