
# GetEnvironmentVariable
Get environment variable by name.

### Syntax
`SystemInfo.GetEnvironmentVariable varName`

### Arguments
varName - CharString

Type|Description
--|--
CharString|Variable name

### Result
CharString

> Requested value
> 
> Returns empty string if not found or no access.

### Example

```
vn ← CharString.New 'temp' 
v ← SystemInfo.GetEnvironmentVariable vn
v.Show ''
```

```
v ← SystemInfo.GetEnvironmentVariable 'temp'
v.Show ''
```
