# GetCrossTabRecordSet
Return a CrossTab table as RecordSet.

### Syntax
`CrossTab.GetCrossTabRecordSet emptyString`

### Argument
emptySting - CharString

### Result
RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
item ← RS.GetItem '\Monthly Data\Import'
ct ← CrossTab.New ''
ct.Layout ← item
ct.RecordSet ← rs
ct.FormatOutput ← 1
ct.Execute ''
crs ← ct.GetCrossTabRecordSet ''
```
