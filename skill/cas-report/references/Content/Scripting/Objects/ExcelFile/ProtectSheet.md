# ProtectSheet
Set password protection for the active worksheet. Equivalent to selecting [Tools/Protection/Protect Sheet] from the main Excel menu.

See also the ProtectWorkbook method.

### Syntax
`ExcelFile.ProtectSheet password`

### Argument
password - CharString

> Leave empty to allow unprotect without a password.

### Result
N/A

### Example

```
XL.ProtectSheet 'password'
```

Use an empty argument to protect a sheet with no password needed to 
unprotect.
```
XL.ProtectSheet ''
```
