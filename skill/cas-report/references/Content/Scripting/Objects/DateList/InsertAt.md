# InsertAt

Inserts a date at a specified position in the DateList. Method takes two arguments. First is the new DateStamp object and the second is a Numeric object integer with the insert location (zero-based index).

### Syntax
`DateList.InsertAt date index`

### Arguments
date - DateStamp
index - Numeric (integer, zero-based)

### Result
DateList

### Example

```
DL ← DateList.New 20250101 20250103 20250105
DL ← DL.InsertAt (DateStamp.New 20250102) 1
```
