# GetScriptArgument
Get argument passed into the subscript. Argument indexes run from 0 to n-1, where n is the number of values passed into the subscript. This method is used along with the `Shell.SetScriptResult` method.

### Syntax
`Shell.GetScriptArgument index`

### Argument
index - Numeric

### Result
Object

### Example

```
Arg1 ← Shell.GetScriptArgument 0
Arg2 ← Shell.GetScriptArgument 1
```
