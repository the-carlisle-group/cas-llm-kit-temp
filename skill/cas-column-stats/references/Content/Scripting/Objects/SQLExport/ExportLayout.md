# ExportLayout
Set a CAS SQL Export item to use as an export template. This property is optional, and is used to default all of the SQLExport object properties. Once this property has been set, you may override one or more properties by explicitly setting them in a script, with the exception of CASFieldNames, SQLFieldNames, and SQLDataTypes, which will always be referenced from the layout.

If the ExportLayout property is not specified, all properties may be set in the script.

The RecordSet property ***must*** always be set.

### Syntax
`SQLExport.ExportLayout ← itemObject`

### Arguments
itemObject 

> Object resulting from CasItems.GetItem.

### Result 
N/A

### Example

```
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\SQL Export'
SQL ← SQLExport.New ''
SQL.ExportLayout ← Item
SQL.RecordSet ← RS
SQL.Execute ''
```
