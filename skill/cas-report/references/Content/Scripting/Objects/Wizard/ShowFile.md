# ShowFile
The file will be opened in a non-modal way using the default application for the file extension.

### Syntax
`Wizard.ShowFile path`

### Argument
path - CharString

### Result
N/A

### Example

```
W ← Wizard.New ''
FP ← CharString.New 'c:\myfile.htm'
W.ShowFile FP
```

If you are in a subscript, you can access the main wizard object from a wizard page object by using the Wizard property of the page:

```
P.Wizard.ShowFile 'c:\myfile.htm'
```
