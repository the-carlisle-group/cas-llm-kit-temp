# RenameFolder
Rename a directory.

### Syntax
`Shell.RenameFolder origPath newPath`

### Arguments
origPath - CharString

newPath - CharString

### Result
N/A

### Example

```
SRC ← CharString.New 'c:\temp\'
DST ← CharString.New 'c:\temp2\'
Shell.RenameFolder SRC DST
```
