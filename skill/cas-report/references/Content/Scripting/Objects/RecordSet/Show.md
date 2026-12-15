# Show
Show records in a modal popup.

*Caution: Large datasets may take a while to open and render*

### Syntax
`RecordSet.Show label`

### Argument
label - CharString

> Window caption.

### Result
N/A

### Example

```
R ← CasSession.GetCurrentFile ''
R.Show ''
R.Show 'My file...'
```
