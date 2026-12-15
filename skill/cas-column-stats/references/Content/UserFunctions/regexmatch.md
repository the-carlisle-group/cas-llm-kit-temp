# regexmatch<span style="float:right;font-size:14pt;"> - Text</span>

Return the number of matches for the row.

### Description

Count how many times a pattern matches in text. The limit is defined by the optional left argument (default is 0 for all matches). Returns number (count of matches).

### Examples
```
regexmatch PAYHIST '[XYZ]'
regexmatch TEXT '\d'
regexmatch EMAIL '^\w+@\w+\.\w+$'
```

### Syntax

```
(Limit) regexmatch TextField SearchPhrase
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Limit | Numeric | Constant | Integer | Yes | 0

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field being searched | No | 
SearchPhrase | Text | Constant |  | No | 

### Result
Type: Numeric

 0=Not found (int column)
