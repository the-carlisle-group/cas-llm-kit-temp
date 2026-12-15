# UserName
Set logon credentials for an ODBC or ADO database.

### Syntax
`SQLExport.UserName ← name`

### Argument
name - CharString

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
```
