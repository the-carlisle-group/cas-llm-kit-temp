# fstrip<span style="float:right;font-size:14pt;"> - Text</span>

Extract the first part of a field up to the first occurrence of a particular character. Useful for extracting the first name from a field.

### Examples
```
',' fstrip NAME
',' fstrip 'Smith, John'
```

### Syntax

```
SingleChar fstrip TextField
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

First part of names.
