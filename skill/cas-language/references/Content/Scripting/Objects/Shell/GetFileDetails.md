# GetFileDetails
Get file details.

HashMap result has the following keys:

Key|Type
--|--
Path|CharString
Directory|CharString
FullName|CharString
Name|CharString
Ext|CharString
Size|Numeric
ModifiedDate|DateStamp
ModifiedTime|Numeric
OwnerId|CharString
OwnerName|CharString
Hidden|Boolean
LastAccessDate|DateStamp
LastAccessTime|Numeric
CreatedDate|DateStamp
CreatedTime|Numeric
CanRead|Boolean
CanWrite|Boolean

### Syntax
`Shell.GetFileDetails path`

### Argument
path - CharString

### Result
HashMap

### Example

```
path ← CharString.New 'c:\temp\' 
rec ← Boolean.New 0
rs ← Shell.GetFileList path rec
fd ← Shell.GetFileDetails rs.Item 0
size ← fd.GetValue 'Size'
size.Show ''
ext ← fd.GetValue 'Ext'
ext.Show ''
```
