# GetShortFileName
Return the file name without the path and extension from a fully qualified file name.

### Syntax
`Shell.GetShortFileName file`

### Argument
file - CharString

### Result
CharString

### Example

```
Path ← CharString.New 'c:\temp\test.pdf'
FN ← Shell.GetShortFileName Path
```
