# regexreplace<span style="float:right;font-size:14pt;"> - Text</span>

Replace search matches with replacement text. This function has special use cases that are enabled by changing the ResultRule parameter.

### Description

Replace text that matches a regular expression pattern. The limit is defined by the optional left argument (default is 0 for all matches). Returns text with pattern matches replaced.

### Examples
```
0 regexreplace '123XXXXXXXXRRRGGG' 'X+R' 'R'
regexreplace PHONE '[^0-9]' ''
regexreplace SSN '\d{3}-\d{2}-(\d{4})' '***-**-$1'
```

### Syntax

```
(Limit) regexreplace TextField SearchPhrase ReplaceWith (Parameter)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Limit | Numeric | Constant | 0 = All matches, +N = replace up to N matches | Yes | 0

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Constant | Values | No | 
SearchString | Text | Field, Constant | Regular Expression | No | 
ReplaceString | Text | Field, Constant |  | No | 
Parameter | Text | Constant | Delimited name-value of parameters that change the PCRE engine behavior | Yes | 

### Result
Type: Text

Text field with matches replaced
