# AddLines

Append one or more lines to a text file. Right argument is a StringList object. Result is a Numeric object with written line count.

### Example

```
T ← TextFile.New 'C:\TEMP\LOG.TXT'
sl ← StringList.New ''
sl.Add 'line 1'
sl.Add 'line 2'
sl.Add CharString.New 'line 3'
T.AddLines sl
```
