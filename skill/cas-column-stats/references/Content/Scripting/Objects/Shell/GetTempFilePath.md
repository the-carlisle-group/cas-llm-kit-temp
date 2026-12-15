# GetTempFilePath
Return a unique nonexistent file path. 

Right argument is the desired extension. If omitted, defaults to `.tmp`.

### Syntax
`Shell.GetTempFilePath ext`

### Argument
ext - CharString

### Result
CharString

### Example

```
FP ← Shell.GetTempFilePath ''

FE ← Shell.GetTempFilePath '.xlsx'
```
