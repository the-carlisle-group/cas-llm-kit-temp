# SetLogFormat
Sets log text format.

### Syntax
`TextFile.SetLogFormat LogFormatType`

### Arguments
LogFormatType - CharString

> XML or CSV

### Result
N/A

### Example

```
T ← TextFile.New 'C:\TEMP\LOG.TXT'
T.SetLogFormat 'CSV'
```
