# GetDirectoryFileDetails
Returns a list of files and details of a directory. 

Empty RecordSet object if the directory contains no files.

Deprecated: Please use [Shell.GetFiles](#Content/Scripting/Objects/Shell/GetFiles).

### Syntax
`Shell.GetDirectoryFileDetails path`

### Argument
path - CharString

> Complete directory path

### Result
RecordSet

Field Name|Description
--|--
FILENAME|File name
FILENAMESHORT|File name in 8.3 format
FILENAMENOEXT|File name without an extension
FILEPATH|Full file path
FILEPATHSHORT|File path in 8.3 format
DATECREATED|Date created
TIMECREATED|Time created
DATEMODIFIED|Date modified
TIMEMODIFIED|Time modified
FILEEXT|File extension. The leading period is not included. I.e. xlsx.
FILESIZE|File size bytes

### Example

```
dir ← CharString.New 'C:\Temp\source\'
details ← Shell.GetDirectoryFileDetails dir
files ← details.GetField 'FILENAMENOEXT'
files.Show ''
```
