# Scripting EditSet.GetStats method
Return Column Stats tab grid as a RecordSet. Object EditSet property must be set before running.

### Example
```
rs ← CasSession.GetCurrentFile''
esi ← rs.GetItem '\CAS Items\Edit Set\General Residential Edits'
es ← EditSet.New''
es.EditSet ← esi
es.RecordSet ← rs
statsrs ← es.GetStats''
stats.Show''
```

![](../../images/kb-scripting-editset-getedits-method.png)
