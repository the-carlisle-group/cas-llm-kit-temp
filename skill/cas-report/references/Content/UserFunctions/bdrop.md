# bdrop<span style="float:right;font-size:14pt;"> - Text</span>

If the last characters of a field match the text string, replace them with blanks.

### Examples
```
'999' bdrop '999234'
'999' bdrop '234990'
```

### Syntax

```
SearchString bdrop TextField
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

Data with string replaced by blanks.
