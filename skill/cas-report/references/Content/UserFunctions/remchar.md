# remchar<span style="float:right;font-size:14pt;"> - Text</span>

Remove blanks or specified characters from a field, squeezing text to the left.

### Description

Characters will be squeezed out of the text field but the field width will remain the same. Using deb is recommended to remove extra spaces.

### Examples
```
'-/%' remchar FIELDNAME  
'-' remchar '123-45-6789' 
deb ' ' remchar FIELD 
```

### Syntax

```
(CharList) remchar TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CharList | Text | Constant | TC Characters to be removed | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Raw data | No | 

### Result
Type: Text

Field with characters removed
