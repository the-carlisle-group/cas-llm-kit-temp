# ToStringList
Get a StringList of all the records. Numeric and Date fields will be formatted according to the result of the GetFormat property.

### Syntax
`Field.ToStringList emptyString`

### Argument
emptyString

### Result
StringList

### Example

```
RS ← CasSession.GetCurrentFile ''
F ← RS.GetField 'LOANSKEY'
SL ← F.ToStringList ''
```
