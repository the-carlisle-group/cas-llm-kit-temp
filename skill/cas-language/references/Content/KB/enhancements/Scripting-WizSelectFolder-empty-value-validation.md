# Scripting WizSelectFolder empty value validation
WizSelectFolder has a new Boolean property ErrorOnEmpty that will force a validation before the next Wizard page is presented.

### Example
```
W←Wizard.New''
W.Start''
PickFolder←WizSelectFolder.New W
PickFolder.Title←'Save Folder Location'
PickFolder.UserInput.FolderName←''
PickFolder.Subtitle←'Select folder'
PickFolder.ErrorOnEmpty ← Boolean.New 1
PickFolder.Run''
```

![](../../images/kb-scripting-wizselect-folder-validation.png)
