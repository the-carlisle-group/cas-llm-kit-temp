# AddLogInfo
Write message or object value to log.

### Syntax
`TextFile.AddLogInfo LogData`

### Arguments
LogData - Object

> Write supported object details to the log file.

### Result
N/A

### Example

```
T ← TextFile.New 'C:\TEMP\LOG.TXT'
T.AddLogInfo 'Process started'
```
