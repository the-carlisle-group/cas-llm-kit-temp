# ErrorOnEmpty

Boolean property. If set to 1, it will present an error message when no folder is selected. User cannot go to the next page until a value is present.

### Example

```

W ← Wizard.New ''
W.Start ''
fileWizard ← WizSelectFile.New W
fileWizard.Title ← 'Save File Location'
fileWizard.ErrorOnEmpty ← Boolean.New 1
fileWizard.Run ''
```
