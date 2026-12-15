# ImportLayout
Optional ImportLayout property specifies a CAS SQL Import item. Import parameters may be specified in the CAS SQL Import item, by specifying properties directly in the script, or by some combination two.

### Syntax
`SQLImport.ImportLayout ← itemObject`

### Arguments
itemObject 

> Object resulting from CasItems.GetItem.

# Result
N/A

### Example

```
RS ← CasSession.GetCurrentFile ''
Item ← RS.GetItem '\Monthly Data\SQL Import'
SQL ← SQLImport.New ''
SQL.ImportLayout ← Item
```
