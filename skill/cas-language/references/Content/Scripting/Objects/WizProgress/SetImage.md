# SetImage

Set an animated image below the message window. This method can only be used after WizProgress.Run is already executed.
#### Accepted Values
- SearchLight
- FileCopy
- EmptyTrash
- Delete
- TaskList
- InternetSearch
- FileCopy2
- FileCopy3
- Delete2
- DownLoad

### Syntax
`WizProgress.SetImage imageName`

### Arguments
imageName - CharString

### Result
N/A

### Example

```
W ← Wizard.New ''
W.Start ''
WP ← WizProgress.New W
WP.Run ''
WP.SetImage 'TaskList'
WP.AddMessage 'Test message'
CasSession.Pause 3
WP.End ''
W.End ''
```
