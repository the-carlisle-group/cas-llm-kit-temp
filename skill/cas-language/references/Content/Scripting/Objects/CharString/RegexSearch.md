
# RegexSearch
Find character values based on a regular expression pattern.

### Syntax
`CharString.RegexSearch pattern`

### Arguments
pattern - CharString

> Regex search pattern (PCRE)

### Result
CharString

### Example

```
r ← CharString.New 'test ipsum test ipsum'
res ← r.RegexSearch 'ipsum'
```
