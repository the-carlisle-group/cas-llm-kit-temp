# CreateFolder
Create a new folder. If it already exists, do nothing.

### Syntax
`Shell.CreateFolder folderPath`

### Argument
folderPath - CharString

### Result
N/A

### Example

```
F ← CharString.New 'c:\temp\newfolder'
Shell.CreateFolder F
```
