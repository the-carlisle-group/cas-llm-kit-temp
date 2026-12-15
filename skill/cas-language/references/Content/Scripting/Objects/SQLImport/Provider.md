# Provider
Name of ADO Data Provider to use for importing.

You can find a list of available providers by opening the CAS SQL Import GUI properties.

### Syntax 
`SQLImport.Provider ← provider`

### Argument
provider - CharString

### Example

```
SQL ← SQLImport.New ''
SQL.Provider ← CharString.New '{Microsoft OLE DB Provider for ODBC Drivers - [MSDASQL]}'
SQL.DataSource ← CharString.New 'ODBC_DATA_SOURCE'
```
