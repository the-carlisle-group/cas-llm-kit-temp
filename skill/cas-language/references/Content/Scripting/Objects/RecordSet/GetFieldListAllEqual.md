# GetFieldListAllEqual
Returns a list of fields where all rows match a specific value. Numeric tolerance and case-sensitivity can be defined.

### Syntax
`RecordSet.GetFieldListAllEqual value option`

### Argument
value - CharString, DateStamp or Numeric
  > Object defines what type of fields will be checked.
  > Object | Field
  > -- | --
  > CharString | Text  
  > DateStamp | Date
  > Numeric | Numeric
  
option - Boolean or Numeric
  > Boolean - Used with CharString to indicate whether to ignore casing.
  >
  > Numeric - Numeric tolerance. Method will take value and use rcc for comparison.

### Result 
StringList

### Example

```
 crs←CasSession.GetCurrentFile '' 
 l←crs.GetFieldListAllEqual CharString.New '' 
 l.Add crs.GetFieldListAllEqual Numeric.New 0 
 l.Add crs.GetFieldListAllEqual (Numeric.New 3).5
 l.Add crs.GetFieldListAllEqual CharString.New 'Paul' 
 l.Add crs.GetFieldListAllEqual (CharString.New 'PAUL') 1
 l.Add crs.GetFieldListAllEqual (CharString.New 'PAUL') 0
 l.Show ''
```
