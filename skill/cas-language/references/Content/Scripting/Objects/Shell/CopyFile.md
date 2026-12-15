# CopyFile
Copy a file to a new location. The file will be overwritten if it exists.

### Syntax
`Shell.CopyFile origPath newPath`

### Argument
origPath - CharString

newPath - CharString

### Result
N/A

### Example

```
SRC ← CharString.New 'c:\temp\myfile.txt'
DST ← CharString.New 'c:\somefolder\temp\myfile2.txt'
Shell.CopyFile SRC DST
```
