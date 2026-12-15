# PutGlobal
Store an object as a global variable for later retrieval by GetGlobal.

Global objects persist across scripts for the entire CAS session.

*Stored items cannot be any GUI objects, such as Wizard.*

### Syntax
`CasSession.PutGlobal name object`

### Arguments
name - Object name
object - Any non-gui object

### Result
N/A

### Example

```
G ← StringList.New 'one,two,three'
CasSession.PutGlobal 'MyGlobalObject' G
```
