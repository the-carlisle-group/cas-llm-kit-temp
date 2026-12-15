# word<span style="float:right;font-size:14pt;"> - Text</span>

Extract a word or string from a character field.

### Description

NOTE: If the delimiter is blank (i.e., ' '), then consecutive delimiters are treated as one unless overridden by the left argument.

### Examples
```
word ADDRESS ',' N 
word ADDRESS ',' (-N)
```

### Syntax

```
(Option) word TextField Delimiter Position
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Option | Numeric | Constant | 0 - Treat Consecutive Delimiters separately; 1 - Treat Consecutive Delimiters as one, 2 - Treat only blanks as consecutive delimiters (default); | Yes | 2

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Raw data | No | 
Delimiter | Text | Constant |  | No | 
Position | Numeric | Constant |  | No | 

### Result
Type: Text
