# Caption
Defines the text that appears in the title bar of the Wizard window.

### Syntax
`Wizard.Caption ← text`

### Argument
text - CharString

### Result
N/A

### Example

```
W←Wizard.New ''
W.Caption ← 'My caption text...'
W.Title ← CharString.New 'My Title'
W.Start ''
WI←WizInfo.New W
WI.AddInfo CharString.New 'Info goes here...'
WI.Run ''
W.End ''
```
