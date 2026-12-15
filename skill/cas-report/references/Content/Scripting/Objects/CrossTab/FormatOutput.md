# FormatOutput
Determines whether the output of CrossTab table will keep the original type (Numeric, Date or Text) or apply the formats defined in the column statistics and change data types to text. Default is false.

### Syntax
`CrossTab.FormatOutput ← bool`

### Arguments
bool - Boolean

### Result
Boolean

>Value|Description
>--|--
>0|False
>1|True

### Example

```
rs ← CasSession.GetCurrentFile ''
item ← RS.GetItem '\Monthly Data\Import'
ct ← CrossTab.New ''
ct.Layout ← item
ct.RecordSet ← rs
ct.FormatOutput ← 1
ct.Execute ''
```
