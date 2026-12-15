# SetFieldTitle

Sets the field title of a field in a RecordSet.

### Syntax
`RecordSet.SetFieldTitle fieldName title`

### Arguments
fieldName - CharString

title - CharString

### Result
N/A

### Example

```
R←CasSession.GetCurrentFile ''
R.SetFieldTitle 'CURBAL' 'Current Balance'    ⍝ Use literal values

⍝ Using objects
fn  ← CharString.New 'CURBAL'
t ← CharString.New 'Current Balance'
R.SetFieldTitle fn t
```
