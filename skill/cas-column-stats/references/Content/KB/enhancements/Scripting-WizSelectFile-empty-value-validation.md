# Scripting WizSelectFile empty value validation
WizSelectFile has a new Boolean property ErrorOnEmpty that will force a validation before the next Wizard page is presented.

### Example
```
W←Wizard.New ''
W.Start ''
fileWizard←WizSelectFile.New W
fileWizard.Title←'Save File Location'
fileWizard.ErrorOnEmpty←Boolean.New 1
fileWizard.Run ''
```

![](../../images/kb-scripting-wizselect-file-validation.png)
