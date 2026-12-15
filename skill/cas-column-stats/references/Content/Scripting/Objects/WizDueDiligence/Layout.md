# Layout

This property defines the CAS Data List.

### Example

```
DL1 ← RS.GetItem '\Reports and Programs\Data Lists\Delinquent Loans'
List1 ← DataList.New'
List1.RecordSet ← RS
List1.Layout ← DL1
```
