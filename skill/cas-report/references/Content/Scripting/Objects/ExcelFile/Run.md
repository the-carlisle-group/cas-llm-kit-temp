# Run
Runs an Excel macro.


### Syntax
`ExcelFile.Run macroName`

### Argument
macroName - CharString

### Result
N/A

### Example

```
F ← ExcelFile.New 'c:\temp\file.xlsm'
F.Run 'myMacro'
```
