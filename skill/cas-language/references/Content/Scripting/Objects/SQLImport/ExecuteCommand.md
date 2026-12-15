# ExecuteCommand
Run SQL statement with no rows returned.  CommandText property is ignored.

### Syntax
`SQLImport.ExecuteCommand sql`

### Argument
sql - CharString

> SQL command that does not return results.

### Result
N/A

### Example

```
SQL ← SQLImport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'

CMD CharString.New 'select * from table'
SQL.ExecuteCommand CMD
```
