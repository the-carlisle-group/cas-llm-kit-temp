# FileName
Complete path to source data file.

### Syntax
`Import.FileName ← fileName`

### Argument
fileName - CharString

### Example

```
FN ← CharString.New 'c:\temp\test.xlsx'
I ← Import.New ''
I.FileName ← FN
```
