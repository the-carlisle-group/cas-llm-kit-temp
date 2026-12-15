# ProtectWorkbook
Protects a workbook. Equivalent to selecting Tools/Protection/Protect Workbook from the main Excel menu.

See also the ProtectSheet method.

### Syntax
`ExcelFile.ProtectWorkbook password`

### Argument
password - CharString

> Leave empty to allow unprotect without a password.

### Result
N/A

### Example

```
XL.ProtectWorkbook 'password'
```

Use an empty argument to protect a workbook with no password needed to unprotect:

```
XL.ProtectWorkbook ''
```
