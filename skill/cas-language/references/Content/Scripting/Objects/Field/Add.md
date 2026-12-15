# Add
Append records to a Field. The right argument must be a Field of the same data type.

*No error checking or key consistency is performed.*

### Syntax
`Field.Add field`

### Argument
field - Field

### Result
N/A

### Example

```
 rs ← CasSession.GetCurrentFile ''
 curbal_field ← rs.GetField 'CURBAL'
 curbal_field.Add curbal_field
 curbal_field.Show ''
```
