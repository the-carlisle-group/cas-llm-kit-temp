# InsertAt
Insert string at a specific location.

### Syntax
`StringList.InsertAt text location`

### Arguments
text - CharString 

location - Numeric 

>Integer with insert location.

### Result
StringList

### Example

```
SL ← StringList.New 'one,two,three,four'
N ← SL.InsertAt 'new' 2
```
