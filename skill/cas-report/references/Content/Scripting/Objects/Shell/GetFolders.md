# GetFolders
Get a list of directories and their details in a specified directory. 

Result is an empty RecordSet if the directory contains no subdirectories.

The returned result names reflect how they are stored on disk, which may differ from their displayed formats. It may be necessary to adjust the casing of path either by converting them to lowercase or uppercase before checking for matches.

Subfolders with no access will be omitted from the result set.

### Syntax
`Shell.GetFolders directoryPath [subfolderCheck]`

### Argument
directoryPath - CharString

subfolderCheck - Boolean
 

> Check whether each directory contains subfolders and get the count on the next level. Checking for subfolderss can greatly reduce the performance. Result columns SUBFOLDER_COUNT and HASSUBFOLDERS only included if this input is set to true.

### Result
RecordSet

Field Name|Description
--|--
FOLDERNAME|Folder Name
PARENTFOLDER|Parent folder path. Trailing slash always dropped.
FOLDERPATH|Full folder path
DATECREATED|Date Created
TIMECREATED|Time Created
DATEMODIFIED|Date Modified
TIMEMODIFIED|Time Modified
OWNER_NAME|Owner Name
OWNER_ID|Owner user id, on Windows a SID
SUBFOLDER_COUNT|How many subfolders in directory.
HASSUBFOLDERS|Contains sub-folders

### Example

```
dir ← CharString.New 'C:\Temp\source\'
details ← Shell.GetFolders dir
details.Show ''
```
