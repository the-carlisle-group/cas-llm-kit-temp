# Layout
A path to an existing Multilevel Pooling report, which is used for referencing predefined properties.

### Syntax
`MultilevelPooling.Layout item`

### Argument
item

> Object resulting from CasItems.GetItem.

### Result
N/A

### Example

```
ML_Layout ← RS.GetItem '\Reports and Programs\Multilevel Pooling Reports\MLP Sample'
MLP ← MultilevelPooling.New ''
MLP.RecordSet ← RS
MLP.Layout ← ML_Layout
```
