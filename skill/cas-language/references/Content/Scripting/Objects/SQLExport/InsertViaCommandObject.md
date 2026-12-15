# InsertViaCommandObject
Use ADO CommandObject instead of (default) ADO RecordSet to insert into the database.

### Syntax
`SQLExport.InsertViaCommandObject ← true`

### Argument
true - Boolean

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
SQL.InsertViaCommandObject ← Boolean.New 1
```
