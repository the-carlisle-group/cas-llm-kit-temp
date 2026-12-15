# SetValue
Set field value at a specific location.

### Syntax
`Field.SetValue index value`

### Argument
index - Numeric

> Index start at 0.

value - CharString, Numeric or DateStamp

> Value type must correspond to the field type.

### Result
N/A

### Example

```
 rs ← CasSession.GetCurrentFile ''
 curbal ← rs.GetField 'CURBAL'
 curbal.SetValue 0 (Numeric.New 123456)
 rs.AddField curbal
```
