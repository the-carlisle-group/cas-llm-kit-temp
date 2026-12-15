# CreatePath
Create a folder in a directory that doesn't exist. The method will create all necessary folders to create the complete path. 

### Syntax
`Shell.CreatePath folderPath`

### Argument
folderPath - CharString

### Result
N/A

### Example

```
F ← CharString.New 'c:\temp\folder\folder\folder\newfolder'
Shell.CreatePath F
```
