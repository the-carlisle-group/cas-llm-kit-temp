# GetFileNames
Returns a list of file names in a folder. The result includes the file name and extension, but not the path. 

See Shell.GetLongFileNames and Shell.GetShortFileNames.

### Syntax
`Shell.GetFileNames folderPath`

### Argument
folderPath - CharString

### Result
StringList

### Example

```
Path ← CharString.New 'C:\temp\'
File ← Shell.GetFileNames Path
```
