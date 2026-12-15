
# Layout
Predefine FieldCompare item layout form GUI [Field Comparison](http://www.carlislegroup.com) object.

### Syntax
`FieldCompare.Layout ← item`

### Arguments
item

> Object resulting from CasItems.GetItem.

### Example

```
RS ← CasSession.GetCurrentFile ''                  
FC ← FieldCompare.New ''         
FC.Layout ← RS.GetItem '\Field Compare Test\Field Comparison'       
FC_RS1 ← FC.RunSummaryRecordSet '' 
```
