# SetFieldDescription

Sets the field description of a field in a RecordSet.

### Syntax
`RecordSet.SetFieldDescription fieldName desc`

### Arguments
fieldName - CharString

desc - CharString

### Result
N/A

### Example

```
R←CasSession.GetCurrentFile ''
R.SetFieldDescription 'CURBAL' 'Current Balance'    ⍝ Use literal values

⍝ Using objects
fn  ← CharString.New 'CURBAL'
desc ← CharString.New 'Current Balance'
R.SetFieldDescription fn desc
```
