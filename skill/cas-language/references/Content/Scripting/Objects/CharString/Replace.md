
# Replace
Creates a copy of the object with every occurrence of a substring replaced with another string.

### Syntax
`CharString.Replace searchText replaceText`

### Arguments
searchText - CharString

replaceText - CharString

### Result
CharString

### Example

```
CS ← CharString.New 'Hello World'
CS1 ← CharString.New 'ello'
CS2 ← CharString.New 'i'
CS ← CS.Replace CS1 CS2
```
