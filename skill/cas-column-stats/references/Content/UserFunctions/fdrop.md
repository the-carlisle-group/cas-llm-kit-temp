# fdrop<span style="float:right;font-size:14pt;"> - Text</span>

If the first characters of the field match the text string, replace with blanks.

### Examples
```
'999' fdrop '999234'
'999' fdrop '990234'
```

### Syntax

```
SearchString fdrop TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SearchString | Text | Constant | Search string. | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field | Text data | No | 

### Result
Type: Text

Data with string replaced with blanks
