# Password
Set logon credentials for an ODBC or ADO database.

### Syntax
`SQLExport.Password ← pw`

### Argument
pw - CharString

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
```
