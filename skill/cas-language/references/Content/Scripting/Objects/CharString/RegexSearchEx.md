# RegexSearchEx
Find character values based on a regular expression pattern. Method gives greater flexibility by allowing overriding default PCRE engine parameters and result codes.

### Syntax
`CharString.RegexSearchEx pattern outputCode params`

### Arguments
pattern - CharString

> Regex search pattern (PCRE)

outputCode - CharString

> Specific output code

params - NameValueCollection

> Regex engine parameters

### Result
CharString

### Example

```
r ← CharString.New 'test ipsum test ipsum'
res ← r.RegexSearchEx 'ipsum' '\0' ''
```
