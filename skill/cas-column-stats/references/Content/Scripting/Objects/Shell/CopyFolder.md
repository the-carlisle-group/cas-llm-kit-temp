# CopyFolder
Copy a directory folder to a new location. The method takes two arguments. The folder will be overwritten if it exists.

### Syntax
`Shell.CopyFolder origPath newPath`

### Argument
origPath - CharString

newPath - CharString

### Result
N/A

### Example

```
SRC ← CharString.New 'c:\temp\'
DST ← CharString.New 'c:\somefolder\temp'
Shell.CopyFolder SRC DST
```
