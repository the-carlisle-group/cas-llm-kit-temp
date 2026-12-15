# Subtitle
Subtitle property is used to set the subtitle of the Wizard.

### Syntax
`Wizard.Subtitle ← subtitle`

### Argument
subtitle - CharString

### Result
N/A

### Example
```
W←Wizard.New ''
W.Title←CharString.New 'My Title'
W.Subtitle ← 'My Sub-Title'
W.Start ''
WI←WizInfo.New W
WI.AddInfo 'Info goes here...'
WI.Run ''
W.End ''
```
### Example

```
W ← Wizard.New ''
W.Title ← 'Enter a Deal Name'
W.Subtitle ← 'Click "Next" to Continue'
```
