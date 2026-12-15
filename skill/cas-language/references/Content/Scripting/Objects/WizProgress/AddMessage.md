# AddMessage
Add text message the status box.

### Syntax
`WuzProgress.AddMessage message`

### Arguments
message - CharString

### Result
N/A

### Example

```
W ← Wizard.New ''
W.Start ''
WP ← WizProgress.New W
WP.Run ''
WP.SetImage 'TaskList'
WP.AddMessage 'Test message 1'
CasSession.Pause 3
WP.AddMessage 'Test message 2'
CasSession.Pause 3
WP.AddMessage 'Test message 3'
WP.End ''
W.End ''
```
