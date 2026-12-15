# SetScriptResult
Set the result of a subscript. The argument is a single object or a collection of objects. This method is used along with the Shell.GetScriptArgument method.

This value becomes the return value of `Shell.ExecuteScript` in the parent script.

### Syntax
`Shell.SetScriptResult object`

### Argument
object - Object|Collection

### Result
N/A

### Example

```
CS ← CharString.New 'some result'
Shell.SetScriptResult CS
```
