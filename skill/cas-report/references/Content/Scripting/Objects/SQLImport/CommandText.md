# CommandText
SQL statement

*Setting CommandText will override ImportLayout settings.*

### Syntax
`SQLImport.CommandText ← sql`

### Argument
sql - CharString

### Example

```
SQL ← SQLImport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
SQL.CommandText ← CharString.New 'select * from table'
```
