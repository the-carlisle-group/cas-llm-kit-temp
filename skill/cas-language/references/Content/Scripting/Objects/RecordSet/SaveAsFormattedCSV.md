
# SaveAsFormattedCSV
Save RecordSet as a CSV (comma separated variable) file with formatted numeric values.

- The export applies numeric formatting from the CAS Data Dictionary to numeric columns.
- Text fields are enclosed in double quotes (") as the text qualifier.
- The file uses a comma (,) as the delimiter.
- The export ***does*** add a blank line at the end of the file.
- If the file exists, it will be overwritten.
- Trailing blanks in text fields are not preserved.

### Syntax
`RecordSet.SaveAsFormattedCSV fileName [useTitles]`

### Arguments
fileName - CharString

  >Full path to the CSV file to create. If no extension is provided, .csv will be added automatically.

useTitles - Boolean (optional, default: 0)

  >0 - Use field names as column headers
  >1 - Use field titles/descriptions as column headers

### Result
N/A

### Example

```
⍝ Basic usage with default settings (field names)
rs.SaveAsFormattedCSV 'c:\myfolder\myfile.csv'

⍝ Use field titles instead of field names
rs.SaveAsFormattedCSV 'c:\myfolder\myfile.csv' 1

⍝ Use field names explicitly
rs.SaveAsFormattedCSV 'c:\myfolder\myfile.csv' 0
```
