
# SQLImport
Imports from an ODBC or ADO data source.

### Example

```
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\SQL Import'
SQL ← SQLImport.New ''
SQL.ImportLayout ← Item
DR ← SQL.Execute ''
```

### Example

```
SQL ← SQLImport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
SQL.Provider ← CharString.New '{Microsoft OLE DB Provider for ODBC Drivers - [MSDASQL]}'
SQL.DataSource ← CharString.New 'ODBC_DATA_SOURCE'
SQL.CommandText ← 'Select * from table'
DR ← SQL.Execute ''
```
