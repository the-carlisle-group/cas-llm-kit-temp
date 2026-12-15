# GetGlobal
Retrieve a global object previously specified with PutGlobal. 

### Syntax
`CasSession.GetGlobal name`

### Arguments
name - CharString

### Result
object

### Example

```
G ← StringList.New 'one,two,three'
CasSession.PutGlobal 'MyGlobalObject' G
S ← CasSession.GetGlobal 'MyGlobalObject'
```
