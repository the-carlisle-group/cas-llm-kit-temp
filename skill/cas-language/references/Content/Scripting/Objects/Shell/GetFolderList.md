# GetFolderList
Get list of folders in a directory.

Recurse true will traverse all sub-folders. This may take a long time when a lot of directories or on a network drive.

### Syntax
`Shell.GetFolderList folderPath recurse`

### Argument
folderPath - CharString

recurse - Boolean

### Result
StringList

### Example

```
path ← CharString.New 'c:\temp\' 
rec ← Boolean.New 1
rs ← Shell.GetFolderList path rec
rs.Show ''
```
