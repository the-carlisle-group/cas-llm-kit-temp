# Layout
Specify CAS Data List item to be utilized as the import template.

### Syntax
`DataList.Layout ← itemObject`

### Arguments
itemObject 

> Object resulting from CasItems.GetItem.

### Example

```
DL1 ← RS.GetItem '\Reports and Programs\Data Lists\Delinquent Loans'
List1 ← DataList.New'
List1.RecordSet ← RS
List1.Layout ← DL1
```
