# GetCrossTabDoc
Return a CrossTab table in an RTF document.

### Syntax
`CrossTab.GetCrossTabDoc emptyString`

### Argument
emptySting - CharString

### Result
RTFDocument

### Example

```
rs ← CasSession.GetCurrentFile ''
item ← RS.GetItem '\Monthly Data\Import'
ct ← CrossTab.New ''
ct.Layout ← item
ct.RecordSet ← rs
ct.FormatOutput ← 1
ct.Execute ''
doc ← ct.GetCrossTabDoc ''
```
