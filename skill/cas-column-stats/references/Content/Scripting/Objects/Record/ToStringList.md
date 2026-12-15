# ToStringList

Creates a StringList object with a item for each field in the Record.

### Syntax
`Record.ToStringList emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
RS ← CasSession.GetCurrentFile ''
REC ← RS.GetRecordByIndex 0
SL ← REC.ToStringList ''
```
