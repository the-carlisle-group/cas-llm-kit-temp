# GetLongFileNames
Returns list of file names in a folder. The result includes the fully qualified path and name.

See Shell.GetShortFileNames and Shell.GetFileNames.

### Syntax
`Shell.GetLongFileNames folderPath`

### Argument
folderPath - CharString

### Result
StringList

### Example

```
Path ← CharString.New 'C:\temp\'
File ← Shell.GetLongFileNames Path
```
