# repeat<span style="float:right;font-size:14pt;"> - Text</span>

Repeat a character or string by a specified number of times.

### Description

Multicharacter strings are repeated with trailing blanks omitted.

### Examples
```
3 repeat 'X'
COUNT_FIELD repeat 'X'
36 repeat CHAR_FIELD
COUNT_FIELD repeat CHAR_FIELD
```

### Syntax

```
NumericField repeat TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumericField | Numeric | Field, Constant | Repeat count | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Character or text to repeat | No | 

### Result
Type: Text

Repeat value(s).
