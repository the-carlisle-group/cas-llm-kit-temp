# ToDateField
Convert a Numeric or Text field to Date.

Date fields will be returned unchanged as a new Field object.

Invalid dates or conversions default to zero.

The method will guess the conversion format when one is not supplied. It's advised to always supply the format string.

Method uses the [makedate](https://v7x.carlislegroup.com/help/index.html#Content/UserFunctions/makedate) user function.

### Syntax
`Field.ToDateField format`

### Argument
format - CharString

Default '', use best guess.

Sample formats

- 'serial'
- 'MMYYYY'
- '[YY]YYDDD'
- 'DD-JAN-YY'
- 'YYMMDD'
- 'M/D/Y'
- 'Y-M'

### Result
Field

### Example

```
rt ← CasSession.GetCurrentFile '' 
fd ← rt.GetField 'MTDATE'
f ← fd.ToDateField 'Serial'
```
