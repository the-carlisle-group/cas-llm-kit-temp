# SetFormatString
Sets the format string of a field in a RecordSet.

### Syntax
`RecordSet.SetFormatString fieldName formatString`

### Arguments
fieldName - CharString

formatString - CharString

### Result
N/A

### Example

```
R←CasSession.GetCurrentFile ''
R.SetFormatString 'CURBAL' 'CF12.2'    ⍝ Use literal values

⍝ Using objects
fn  ← CharString.New 'CURBAL'
fmt ← CharString.New 'CF12.2'
R.SetFormatString fn fmt
```
