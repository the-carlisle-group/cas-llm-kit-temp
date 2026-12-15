
# SaveAsCSV
Save RecordSet as a CSV (comma separated variable) file.

- The export does not add a blank line at the end of the file.
- Text fields are enclosed in double quotes (") as the text qualifier when the field contains double quotes or the delimiter character.

### Syntax
`RecordSet.SaveAsCSV fileName [useTitles [appendToFile [delimiter]]]`

### Arguments
fileName - CharString

  >Full path to the CSV file to create. If no extension is provided, .csv will be added automatically.

useTitles - Boolean (optional, default: 0)

  >0 - Use field names as column headers
  >1 - Use field titles/descriptions as column headers

appendToFile - Boolean (optional, default: 0)

  >0 - Overwrite file if it exists
  >1 - Append to existing file (no headers will be added when appending)

delimiter - CharString (optional, default: ',')

  >Single character to use as field delimiter. Common options include ',' (comma), ';' (semicolon), '|' (pipe), or tab character.

### Result
N/A

### Example

```
⍝ Basic usage with default comma delimiter
rs.SaveAsCSV 'c:\myfolder\myfile.csv'

⍝ Use field titles instead of field names
rs.SaveAsCSV 'c:\myfolder\myfile.csv' 1

⍝ Append to existing file
rs.SaveAsCSV 'c:\myfolder\myfile.csv' 0 1

⍝ Use semicolon delimiter
rs.SaveAsCSV 'c:\myfolder\myfile.csv' 0 0 ';'

⍝ Use pipe delimiter with field titles
rs.SaveAsCSV 'c:\myfolder\myfile.csv' 1 0 '|'

⍝ Use tab delimiter
rs.SaveAsCSV 'c:\myfolder\myfile.csv' 0 0 (CharString.Tab'')
```
