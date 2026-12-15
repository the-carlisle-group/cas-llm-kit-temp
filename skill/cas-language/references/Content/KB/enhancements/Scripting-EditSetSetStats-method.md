# Scripting EditSet.SetStats method

Override template Edits tab. Input is a RecordSet with required Text fields; ONOFF (Optional), EXPRESSION, DESCRIPTION, and FIELDS. EditSet property must be set before running.

### Example

```
rs ← CasSession.GetCurrentFile''
ers ← CasSession.GetFile 'c:\temp\editsfile.cas'
esi ← rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel''
es ← EditSet.New''
es.EditSet ← esi
es.RecordSet ← esi
r ← es.SetEdits ers 
```
