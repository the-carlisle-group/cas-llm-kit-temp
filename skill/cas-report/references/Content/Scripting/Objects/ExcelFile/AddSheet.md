# AddSheet
Add a new sheet the current ExcelFile object. New sheets are placed at the end. New sheet automatically becomes the active sheet.

### Syntax
`ExcelFile.AddSheet name`

### Argument
name - CharString

### Result
N/A

### Example

```
Xl.AddSheet 'Loan Data'
```

To add a new sheet accepting the default name of 'Sheet#'
```
Xl.AddSheet ''
```
