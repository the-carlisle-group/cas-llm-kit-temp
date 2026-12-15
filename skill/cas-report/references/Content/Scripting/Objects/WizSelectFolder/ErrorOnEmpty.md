# ErrorOnEmpty
Boolean property. If set to 1, it will present an error message when no folder is selected. User cannot go to the next page until a value is present.

### Syntax
`WizSelectFolder.ErrorOnEmpty←Boolean.New 1`

### Examples
```
W←Wizard.New ''
W.Start ''
folderWizard←WizSelectFolder.New W
folderWizard.Title←'Save Folder Location'
folderWizard.ErrorOnEmpty←Boolean.New 1
folderWizard.Run ''
```
