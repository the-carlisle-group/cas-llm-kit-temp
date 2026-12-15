# RegexSearch
Return a list of items that contain the search pattern.

### Syntax
`StringList.RegexSearch regex`

### Argument
regex - CharString

### Result
StringList

### Example

```
SubStr ← CharString.New 'ake'
S1 ← StringList.New 'Cake' 'Snack' 'Blake' 
S2 ← S1.RegexSearch SubStr
SubStr ← CharString.New '(?i)ake'
S2 ← S1.RegexSearch SubStr
```
