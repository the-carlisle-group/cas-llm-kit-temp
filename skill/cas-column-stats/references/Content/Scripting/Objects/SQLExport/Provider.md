# Provider
Name of the ADO Data Provider to use for the operation. You can find a list of available providers by opening the CAS SQL Export GUI properties.

### Syntax
`SQLExport.Provider ← name`

### Argument
name - CharString

### Result
N/A

### Example

```
SQL ← SQLExport.New ''
SQL.Provider ← CharString.New '{Microsoft OLE DB Provider for ODBC Drivers - [MSDASQL]}'
SQL.DataSource ← CharString.New 'ODBC_DATA_SOURCE'
```
