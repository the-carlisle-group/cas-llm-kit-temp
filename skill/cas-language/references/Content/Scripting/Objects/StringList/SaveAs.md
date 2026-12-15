# SaveAs
Save list items to UTF-8 text file. Each item will be on its own line. 

*Process will block the write process 5000 lines at a time.*

<a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/KB/enh-scripting-stringlist-save-to-textfile.html">StringList to text file</a>

### Syntax
`StringList.SaveAs filePath overWrite wizProg`

### Arguments
filePath - CharString

overWrite - Boolean

> Overwrite existing files. Default behavior is to append data.

wizProg - WizProgress 

> Write messages to an instance of a WizProgress object.

### Result
N/A

### Example

```
filePath ← CharString.New 'c:\temp\slout.txt'
sl ← StringList.New ''
sl.AddString 'Line 1'
sl.AddString 'Line 2'
sl.Add CharString.New 'Line 3'
sl.SaveAs filePath 1
```
