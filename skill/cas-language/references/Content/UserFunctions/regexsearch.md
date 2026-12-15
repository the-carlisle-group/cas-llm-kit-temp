# regexsearch<span style="float:right;font-size:14pt;"> - Text</span>

Return string(s) that match regular expression search criteria.

### Description

Extract text that matches a regular expression pattern. The limit is defined by the optional left argument (default is 1 for first match only). Returns comma-delimited list of matching text.

### Examples
```
0 regexsearch NAME '((?<!\w)WI\w+)|RO|ST' 
regexsearch PHONE '^\d{3}'
0 regexsearch TEXT '\w+@\w+\.\w+'
```

### Syntax

```
(Limit) regexsearch TextField SearchPhrase
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Limit | Numeric | Constant | 0 = All matches, +N = first N matches, -N = specific match number | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field being searched | No | 
SearchPhrase | Text | Field, Constant |  | No | 

### Result
Type: Text

Delimited list of search matches
