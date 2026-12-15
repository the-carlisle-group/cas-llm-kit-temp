# UseTempFile
Use temporary file for caching data during the import. Default is true.

Smaller data sets may be imported without a temporary file but we suggest leaving the default setting.

### Syntax
`SQLImport.UseTempFile ← flag`

### Argument
flag - Boolean

>Value|Description
>--|--
>0|False
>1|True

### Example

```
SQL ← SQLImport.New ''
SQL.UseTempFile ← Boolean.New 0
```
