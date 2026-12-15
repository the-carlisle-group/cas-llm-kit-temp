# SetReadOnly
Sets the ReadOnly attribute of a file.

### Syntax
`Shell.SetReadOnly bool`

### Argument
bool - Boolean

> Value|Description
> --|--
> 1|True
> 0|False

### Result
N/A

### Example

```
ro ← Boolean.New 1
Shell.SetReadOnly 'c:\ports\test.doc' ro
Shell.SetReadOnly 'c:\ports\test.doc' 0
```
