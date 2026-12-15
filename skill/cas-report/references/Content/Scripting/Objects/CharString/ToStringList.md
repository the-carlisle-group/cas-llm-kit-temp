# ToStringList
Break up a CharString into separate words of a StringList based on a delimiter.

### Syntax
`CharString.ToStringList delimiter`

### Arguments
delimiter - CharString

> Separator character

### Result
StringList

### Example

```
C ← CharString.New 'a,b,c,d,e,f,g'
SL ← C.ToStringList ','
```
