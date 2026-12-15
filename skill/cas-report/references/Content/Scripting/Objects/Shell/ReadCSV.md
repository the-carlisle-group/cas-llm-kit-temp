
# ReadCSV
Read one or more CSV files and return as a RecordSet.

- Supports reading a single CSV file or multiple files using wildcards (e.g., *.csv).
- All fields are imported as Text type.
- When reading multiple files, fields are aligned by name across all files.
- Missing fields in individual files are filled with empty strings.
- A FILE_KEY field is automatically added to track the source file path for each record.
- Field names are normalized to valid CAS field names (special characters removed).

### Syntax
`Shell.ReadCSV filePath`

### Arguments
filePath - CharString

  >Full path to the CSV file to read, or a wildcard pattern to read multiple files (e.g., 'c:\data\*.csv').

### Result
RecordSet

### Example

```
⍝ Read a single CSV file
rs ← Shell.ReadCSV 'c:\myfolder\data.csv'

⍝ Read all CSV files in a directory
rs ← Shell.ReadCSV 'c:\myfolder\*.csv'
```
