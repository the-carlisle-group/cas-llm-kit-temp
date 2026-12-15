# Run
The method is similar to the Shell.Command method, but it does not wait for the operation to complete. It operates asynchronously.

The Run method uses the Windows Scripting Host Run method.

### Syntax
`Shell.Run cmd`

### Argument
cmd - CharString

### Result
N/A

### Example

```
cmd ← CharString.New 'Notepad /a C:\Documents\File.txt'
Shell.Run cmd
```
