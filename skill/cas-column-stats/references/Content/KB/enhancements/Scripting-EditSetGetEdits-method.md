# Scripting EditSet.GetEdits method
Return Edits tab grid as a RecordSet. Object EditSet property must be set before running.

### Example
```
rs ← CasSession.GetCurrentFile''
esi ← rs.GetItem '\CAS Items\Edit Set\General Residential Edits'
es ← EditSet.New''
es.EditSet ← esi
es.RecordSet ← rs
editsrs ← es.GetEdits''
editsrs.Show''
```

![](../../images/kb-scripting-editset-getstats-method.png)
