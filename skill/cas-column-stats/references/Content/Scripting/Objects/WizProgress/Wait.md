# Wait
Prevent WizProgress from automatically advancing to the next Wizard page.

### Syntax
`WizProgress.Wait emptyString`

### Arguments 
emptyString

### Example

```
W ← Wizard.New ''
W.Start 0
P ← WizProgress.New W
P.Subtitle ← 'This is the Progress object'
P.Messages ← 1
P.Run ''
P.AddMessage 'Downloading records...'
P.AddMessage 'Calculating results...'
P.Wait 0
P.End ''
```
