
# GetEnvironmentVariables
Get all available environment variables for the current user and process.

### Syntax
`SystemInfo.GetEnvironmentVariables emptyString`

### Arguments
emptyString

### Result
RecordSet

> Result contains two columns: KEY and VALUE.

### Example

```
ev ← SystemInfo.GetEnvironmentVariables ''
```
