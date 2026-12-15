# RegexReplace
Replace character using regular expression for matching values.

### Syntax
`CharString.RegexReplace pattern value`

### Arguments
pattern - CharString

> Regex search pattern (PCRE)
> 
value - CharString

> Replacement value

### Result
CharString

### Example

```
cs ← CharString.New 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus at arcu vitae nisl luctus bibendum nec facilisis arcu. Integer finibus.'
res ← cs.RegexReplace 'ipsum' 'test'
res ← cs.RegexReplace 'IPSUM' 'test'
res ← cs.RegexReplace '(?i)IPSUM' 'test'
search ← CharString.New '(?&lt;first&gt;\w)(?&lt;remainder&gt;\w*)'
replace ← CharString.New '\u&lt;first&gt;\l&lt;remainder&gt;'
res ← cs.RegexReplace search replace
```
