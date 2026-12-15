# GetMessages
Return current text.

### Syntax
`WizProgress.GetMessages emptyString`

### Arguments
emptyString

### Result
StringList

### Example

```
P ← WizProgress.New W
P.Image ← DownLoad
P.Subtitle ← This is the Progress object
P.Messages ← 1
P.Run '' 
P.AddMessage Downloading records...
P.AddMessage Calculating results...
SL ← P.GetMessages ''
SL.Show ''
P.End ''
```
