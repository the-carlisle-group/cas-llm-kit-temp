# bstrip<span style="float:right;font-size:14pt;"> - Text</span>

Extract the last part of a field after the last occurrence of a particular character. Useful for extracting the last name in a 'last name last' field.

### Examples
```
',' bstrip NAME
',' fstrip 'Smith, John'
```

### Syntax

```
SingleChar bstrip TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SingleChar | Text | Constant | Single character delimiter | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Text field to process | No | 

### Result
Type: Text

Text field with stripped data.
