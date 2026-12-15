# RunMacro
Runs an Excel macro.

The macro is scoped to the current sheet. I.e. Sheet1!MacroName.

### Syntax
`ExcelFile.RunMacro macroName`

### Argument
macroName - CharString

### Result
N/A

### Example

```
F ← ExcelFile.New 'c:\temp\file.xlsm'
F.RunMacro 'myMacro'
```
