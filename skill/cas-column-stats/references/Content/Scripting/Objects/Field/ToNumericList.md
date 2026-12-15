# ToNumericList
Return a NumericList object, containing a list of records.

*This will not work with Text fields.*

### Syntax
`Field.ToNumericList emptyString`

### Argument
emptyString

### Result
NumericList

### Example

```
RS ← CasSession.GetCurrentFile ''
F ← RS.GetField 'LOANSKEY'
SL ← F.ToNumericList ''
```
