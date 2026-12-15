# RecordSet
Set the RecordSet object that contains the export data.

### Syntax
`SQLExport.RecordSet ← data`

### Argument
data - RecordSet

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
SQL.RecordSet ← CasSession.GetCurrentFile ''
```
