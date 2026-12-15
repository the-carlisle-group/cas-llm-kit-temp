
# SQLExport
Exports data to an ODBC or ADO data source.

### Example

```
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\SQL Export'
SQL ← SQLExport.New ''
SQL.ExportLayout ← Item
SQL.RecordSet ← RS
SQL.Execute ''
```
