# regexlength<span style="float:right;font-size:14pt;"> - Text</span>

Return the length of each search match in the row.

### Description

Get the length of text matching a regular expression pattern. The limit is defined by the optional left argument (default is 1 for first match only). Returns comma-delimited list of match lengths.

### Examples
```
regexlength TEXT '\b\w+\b'
0 regexlength TEXT '\b\w+\b'
regexlength PAYHIST '0+$'
```

### Syntax

```
Limit regexlength TextField SearchPhrase
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Limit | Numeric | Constant | 0 = All, +N = number up to, -N =exact match | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field being searched | No | 
SearchPhrase | Text | Constant |  | No | 

### Result
Type: Numeric, Text

Length of matches in each row
