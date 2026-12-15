
# Wizard
Presents a multi-page dialog box, with forward and back buttons, that guides the user through a complex task.

### Example

```
W←Wizard.New ''
W.Title←CharString.New 'My Title'
W.Start ''
WI←WizInfo.New W
WI.AddInfo CharString.New 'Info goes here...'
WI.Run ''
W.End ''
```
