# UserName

The UserName CharString property is used to set logon credentials for an ODBC or ADO database.

### Example

```
SQL ← SQLImport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
```
