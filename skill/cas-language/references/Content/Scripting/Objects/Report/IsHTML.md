# IsHTML
 Indicates whether the report is in HTML format. Returns a Boolean object that is true if the report is HTML, and false otherwise.

### Syntax
`isHtml ← Report.IsHTML`

### Argument
isHtml - Boolean

### Example

```
REP ← RS.RunCASReport item 'HTML' 0
IsHtml ← REP.IsHTML
IsHtml.Show ''
```
