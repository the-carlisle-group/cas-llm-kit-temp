
# TextFile

Creates a new or manipulates a simple text file.

To create a new text file:

### Example

```
T ← TextFile.New 'C:\TEMP\LOG.TXT'
sl ← StringList.New ''
sl.Add 'line 1'
sl.Add 'line 2'
sl.Add CharStrin.New 'line 3'
T.AddLines sl
T.AddLine 'add some text.'
```
