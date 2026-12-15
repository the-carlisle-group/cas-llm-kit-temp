
# Layout
A path to an existing CrossTab report, which is used for referencing predefined properties.

### Syntax
`CrossTab.Layout ← item`

### Arguments
item

> Object resulting from CasItems.GetItem.

### Example

```
RS ← CasSession.GetCurrentFile ''
CT_Layout ← RS.GetItem '\Reports and Programs\CrossTab Reports\CT Sample'
CT ← CrossTab.New ''
CT.RecordSet ← RS
CT.Layout ← CT_Layout
CT.Execute ''
```
