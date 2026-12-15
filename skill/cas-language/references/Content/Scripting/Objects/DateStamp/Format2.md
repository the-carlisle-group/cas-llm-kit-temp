# Format2
Return a formatted date. 

The formatting is done using the .NET DateTime.ToString method and syntax. Please see MSDN help for valid DateTime.ToString formatting options.

### Syntax
`DateStamp.Format2 formatString`

### Argument
formatString - CharString

### Result
CharString

### Example

```
dt ← DateStamp.New ''
str ← dt.Format2 'YYYY/dd/MM'
```
