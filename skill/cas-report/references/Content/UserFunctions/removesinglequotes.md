# removesinglequotes<span style="float:right;font-size:14pt;"> - Text</span>

Remove single quotes from a text field.

### Description

Single quote characters will be squeezed out of the text field and trailing blanks will be trimmed to the widest field value.

### Examples
```
removesinglequotes ADDRESS
removesinglequotes 'O''Reilly'
dtb '''' remchar FIELD
```

### Syntax

```
removesinglequotes TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Text Data | No | 

### Result
Type: Text

Text field with single quotes removed.
