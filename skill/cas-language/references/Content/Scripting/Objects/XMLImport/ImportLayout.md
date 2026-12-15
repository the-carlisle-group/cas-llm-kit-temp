# ImportLayout

The ImportLayout property specifies the CAS XML Import item to be utilized by the XMLImport object.

### Example

```
RS ← CasSession.GetCurrentFile ''
LI ← RS.GetItem '\Imports\FNMA ULDD XML Import'
X ← XMLImport.New ''
X.ImportLayout ← LI
```
