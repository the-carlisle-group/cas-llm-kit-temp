# IsLocalSelectionCriteria
Check if CAS item Selection Criteria is set to Local.

### Syntax
`CasItems.IsLocalSelectionCriteria item`

### Arguments
item - CAS Binary Item

### Result
Boolean

### Example

```
cs ← CasSession.GetCurrentFile ''
item ← cs.GetItem '\New CAS Report 1'
b ← CasItems.IsLocalSelectionCriteria item
b.Show ''
```
