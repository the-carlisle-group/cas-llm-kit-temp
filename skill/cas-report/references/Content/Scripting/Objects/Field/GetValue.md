# GetValue
Get a field value at a specific location.

Returns a CharString, Numeric or DateStamp based on field type.

### Syntax
`Field.GetValue index`

### Argument
index - Numeric

### Result
CharString | Numeric | DateStamp

### Example

```
 rs ← CasSession.GetCurrentFile ''
 curbal ← rs.GetField 'CURBAL'
 v ← curbal.GetValue Numeric.New 0
 v.Show ''
```
