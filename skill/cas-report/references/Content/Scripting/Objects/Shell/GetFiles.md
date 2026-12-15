# GetFiles
Returns a list of files along with their details in a specified directory. 

Returns an Empty RecordSet object if the directory contains no files.

The returned result names reflect how they are stored on disk, which may differ from their displayed formats. It may be necessary to adjust the casing of path either by converting them to lowercase or uppercase before checking for matches.

File name portion of the path may contain wildcard characters, (? or *), where the characters will be replaced by valid characters. 

Files with no access will be omitted from the result set.

`c:\temp\*.xlsx`

### Syntax
`Shell.GetFiles directoryPath`

### Argument
directoryPath - CharString

### Result
RecordSet

Field Name|Description
--|--
FILENAME|File name
FILENAMENOEXT|File name without an extension
FILEPATH|Full file path
DATECREATED|Date created
TIMECREATED|Time created
DATEMODIFIED|Date modified
TIMEMODIFIED|Time modified
FILEEXT|File extension.
FILESIZE|File size bytes
OWNER_NAME|Owner Name
OWNER_ID|Owner user id, on Windows a SID

### Example

```
dir ← CharString.New 'C:\Temp\source\'
details ← Shell.GetFiles dir
files ← details.GetField 'FILENAMENOEXT'
files.Show ''

dir ← CharString.New 'C:\Temp\source\*.xlsx'
details ← Shell.GetFiles dir
xlsx ← details.GetField 'FILEPATH'
xlsx.Show ''
```
