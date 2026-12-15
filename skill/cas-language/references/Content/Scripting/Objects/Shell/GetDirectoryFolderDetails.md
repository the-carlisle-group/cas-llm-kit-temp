# GetDirectoryFolderDetails
Returns the details of a directory. 

Empty RecordSet object if the directory contains no sub-folders.

Deprecated: Please use [Shell.GetFolders](#Content/Scripting/Objects/Shell/GetFolders).

### Syntax
`Shell.GetDirectoryFolderDetails folderPath`

### Argument
folderPath - CharString

### Result
RecordSet

Result will include the following fields:
 

>- FOLDERNAME
>- PARENTFOLDER
>- SHORTNAME
>- FOLDERPATH
>- SHORTPATH
>- DATECREATED
>- TIMECREATED
>- DATEMODIFIED
>- TIMEMODIFIED
>- HASSUBFOLDERS
>- FOLDERSIZE

### Example

```
DST ← CharString.New 'c:\temp'
RS ← Shell.GetDirectoryFolderDetails DST
```
