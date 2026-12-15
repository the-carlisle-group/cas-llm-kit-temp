# Display
Displays the RecordSet in a form with the specified title, selection, and column list.

### Syntax
`RecordSet.Display Title Selection ColumnList ShowFlag`

### Arguments
Title - CharString

> Form title

Selection - CharString

> Selection statement

ColumnList - CharString

> Column list

ShowFlag - Boolean

> Display Boolean flag

### Result
N/A

### Example

```
rs ← CasSession.GetCurrentFile ''
rs.Display 'My Data' '' '' 1
```
