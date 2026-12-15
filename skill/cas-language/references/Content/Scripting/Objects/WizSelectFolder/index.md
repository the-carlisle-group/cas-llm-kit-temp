
# WizSelectFolder

Allows the user to browse the operating system for a folder.

The FolderName property is a CharString object. It may be set before executing the Run method to provide a default value, and then queried after the Run method to determine the user's selection.

The StartIn property is a CharString object that specifies the path where browsing should start. Specifying a StartIn folder will restrict the user to selecting a folder under that path.

For example:

### Example

```
W ← Wizard.New ''
SF ← WizSelectFolder.New W
SF.FolderName ← 'C:\Folder\SubFolder'
SF.Run ''
SF.FolderName.Show ''
```

Note that the resulting folder name will not have a trailing slash ('\'), and that if you are constructing a file name, you will need to include it:

File ← SF.FolderName.Cat '\File.txt'
