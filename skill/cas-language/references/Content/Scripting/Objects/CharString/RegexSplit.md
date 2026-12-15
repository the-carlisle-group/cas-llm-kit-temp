# RegexSplit
Return list containing items split on each match of the regular expression.

### Syntax
`CharString.RegexSplit pattern`

### Arguments
pattern - CharString

> Regex search pattern (PCRE)

### Result
StringList

### Example

```
str ← CharString.New 'this is a test'
S1 ← str.RegexSplit ' '
```

### Example

```
str ← CharString.New 'th1is Ais a test'
S1 ← str.RegexSplit '\dis'
```
