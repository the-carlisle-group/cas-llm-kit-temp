# GetDataType
Get the field data type.

- Numeric
- Text
- Date

### Syntax
`Field.GetDataType emptyString`

### Argument
emptyString

### Result
CharString

### Example

```
 rs ← CasSession.GetCurrentFile ''
 curbal ← rs.GetField 'CURBAL'
 v ← curbal.GetDataType ''
 v.Show ''
```
