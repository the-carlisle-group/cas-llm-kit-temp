# Title
Title property is used to set the Title of the Wizard.

### Syntax
`Wizard.Title ← title`

### Argument
title - CharString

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
