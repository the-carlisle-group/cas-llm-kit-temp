# RenameFile
Rename a file.

### Syntax
`Shell.RenameFile origPath newPath`

### Arguments
origPath - CharString

newPath - CharString

### Result
N/A

### Example

```
SRC ← CharString.New 'c:\temp\file1.txt'
DST ← CharString.New 'c:\temp\filenew.txt'
Shell.RenameFile SRC DST
```
