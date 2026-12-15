# QuoteEach
Add a double-quote character to the beginning and end of each item in the list.

### Syntax
`StringList.QuoteEach emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
SL1 ← StringList.New 'one,two,three'
C ← CharString.New '"'
SL1 ← SL1.QuoteEach C
```
