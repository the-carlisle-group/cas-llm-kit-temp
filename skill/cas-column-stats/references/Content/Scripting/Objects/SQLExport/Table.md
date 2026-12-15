# Table
Name of the table to create and append, or update.

### Syntax
`SQLExport.Table ← name`

### Argument
name - CharString

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.Provider ← CharString.New '{Microsoft OLE DB Provider for ODBC Drivers - [MSDASQL]}'
SQL.DataSource ← CharString.New 'ODBC_DATA_SOURCE'
SQL.Table ← CharString.New 'LOANS_TABLE'
```
