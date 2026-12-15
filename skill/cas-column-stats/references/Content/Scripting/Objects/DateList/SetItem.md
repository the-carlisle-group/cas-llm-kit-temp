# SetItem

Replace a date within the DateList collection.

The method takes two arguments. First is a Numeric object instance with the zero-based index of date to replace. The second is a DateStamp object that replaces the existing date.

### Syntax
`DateList.SetItem index date`

### Arguments
index - Numeric (integer, zero-based)
date - DateStamp

### Result
N/A

### Example

```
DL ← DateList.New 20250101 20250102 20250103 20250104 20250105
DL.SetItem 2 20250201
DL.SetItem 4 (DateStamp.New 20250301)
```
