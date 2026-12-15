# ExecuteScript
Execute a subscript from the current script. The method requires the `script` argument and one argument payload object. If you need to pass multiple values, group them inside that payload.

If no specific input values are required, pass a dummy payload object such as `Numeric.New 0` or an empty `Collection`.

For new script patterns, prefer passing a single `HashMap`, `Collection`, or typed list object instead of many positional arguments. This creates a more stable interface as scripts evolve.

After `Shell.ExecuteScript` returns, the parent script's ContinueAll and GlobalContinueAll settings are preserved.

### Syntax
`Shell.ExecuteScript script payload`

### Argument
script - CasItem

>The script to execute.

payload - Object

>The required argument payload. To pass multiple objects, group them in parentheses as one payload.

### Result
Object|Collection

### Example

```
RS1 ← CasSession.GetCurrentFile ''
RS2 ← CasSession.GetCurrentSelection ''
RS ← CasSession.GetCurrentFile ''
S ← RS.GetItem '\Scripts\SecondScript'
Shell.ExecuteScript S RS1
Shell.ExecuteScript S (RS1 RS2)
```

You can assign the result of Shell.ExecuteScript and it will contain the object(s) set by Shell.SetScriptResult.

```
RS1 ← CasSession.GetCurrentFile ''
RS2 ← CasSession.GetCurrentSelection ''
RS ← CasSession.GetCurrentFile ''
S ← RS.GetItem '\Scripts\SecondScript'
R ← Shell.ExecuteScript S RS1
```
