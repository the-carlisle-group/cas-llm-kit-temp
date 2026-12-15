# GetFileList
Get list of files in a directory.

Recurse true will traverse all sub-folders. This may take a long time when a lot of files are present or on a network drive.

File name portion of the path may contain wildcard characters, (? or *), where the characters will be replaced by valid characters.

Note: Type checking may be slow in some environments, especially with network storage that has many files.

### Syntax
`Shell.GetFileList folderPath recurse [checkType]`

### Argument
folderPath - CharString

recurse - Boolean

checkType - Boolean

>Default is true. When true, validates entry type and filters out directories. When false, skips the type check and returns the raw listing. This can include directories or inaccessible entries, which may break downstream file processing.

### Result
StringList

### Example

```
path ← CharString.New 'c:\temp\*.xlsx'
rec ← Boolean.New 0
rs ← Shell.GetFileList path rec
rs.Show ''

path ← CharString.New 'c:\temp'
rec ← Boolean.New 0
checkType ← Boolean.New 0
rs ← Shell.GetFileList path rec checkType
rs.Show ''
```
