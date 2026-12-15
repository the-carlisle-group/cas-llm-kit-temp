# wordcount<span style="float:right;font-size:14pt;"> - Text</span>

Count the number of words in a text field.

### Description

NOTE: The delimiter defaults to a blank if it is not specified and If the delimiter is a blank (i.e., ' '), then consecutive delimiters are treated as one.

### Examples
```
wordcount ADDRESS 
'#' wordcount ADDRESS
```

### Syntax

```
(Delimiter) word TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Delimiter | Text | Field, Constant | T1 Delimiter character | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Data | No | 

### Result
Type: Numeric

Number of &#39;words&#39; in each record
