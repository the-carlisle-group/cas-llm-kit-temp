# ToCollection
Method returns a collection of CharString, Numeric, or DateStamp objects depending on the data type of the field.

### Syntax
`Field.ToCollection emptyString`

### Argument
emptyString

### Result
StringList|NumericList|DateList

### Example

```
RS ← CasSession.GetCurrentFile ''
F ← RS.GetField 'CURBAL'
C ← F.ToCollection ''
```
