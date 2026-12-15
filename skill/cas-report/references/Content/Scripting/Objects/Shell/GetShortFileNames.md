# GetShortFileNames
Returns a list of file names in a folder. The result does not contain an extension or path. 

See Shell.GetLongFileNames and Shell.GetFileNames.

### Syntax
`Shell.GetShortFileNames folderPath`

### Argument
folderPath - CharString

### Result
StringList

### Example

```
Path ← CharString.New 'C:\temp\'
File ← Shell.GetShortFileNames Path
```
