# HTML
HTML content of the report, stored as a `CharString` object. Use the `IsHTML` property to check if the report is in HTML format if you are not certain about the output.

### Syntax
`htmlContent ← Report.HTML`

### Argument
htmlContent - CharString

### Example

```
REP ← RS.RunCASReport item 'HTML' 0
HtmlContent ← REP.HTML
HtmlContent.Show ''
```
