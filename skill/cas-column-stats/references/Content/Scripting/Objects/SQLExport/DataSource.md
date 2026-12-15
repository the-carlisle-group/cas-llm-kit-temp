# DataSource
Name of an ODBC connection or a full database connection string for the operation.

See [www.connectionstrings.com](https://www.connectionstrings.com) for help defining ADO data sources.

For Microsoft Jet databases, like MS Access, the DataSource property is the full path and name of the file. 

### Example

```
SQL ← SQLExport.New ''
SQL.UserName ← CharString.New 'DBUSER'
SQL.Password ← CharString.New 'SOME_PW'
SQL.Provider ← CharString.New '{Microsoft OLE DB Provider for ODBC Drivers - [MSDASQL]}'
SQL.DataSource ← CharString.New 'ODBC_DATA_SOURCE'
```
