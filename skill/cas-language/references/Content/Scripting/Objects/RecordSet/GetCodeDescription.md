# GetCodeDescription
Returns the code description from a code.

### Syntax
`RecordSet.GetCodeDescription item code`

### Arguments
item - CharString

> Field name or table name.

code - CharString|Numeric

> Code value, which may be text or numeric.

### Result
CharString

### Example

```
R ← CasSession.GetCurrentFile ''
C ← R.GetCodeDescription 'PROPTYPE' 'SF'
```
