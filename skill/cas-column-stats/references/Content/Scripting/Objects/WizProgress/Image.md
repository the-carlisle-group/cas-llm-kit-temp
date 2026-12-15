# Image
Set an animated image below the message window. This property can only be set ***before*** WizProgress.Run is executed.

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
`WizProgress.Image ← imageName`

### Arguments
imageName - CharString

### Result
N/A

### Example

```
W ← Wizard.New ''
W.Start ''
WP ← WizProgress.New W
WP.Image ← 'TaskList'
WP.Run ''
WP.AddMessage 'Test message'
CasSession.Pause 3
WP.End ''
W.End ''
```
