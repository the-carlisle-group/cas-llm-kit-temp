# notlistin<span style="float:right;font-size:14pt;"> - Relational</span>

Return items in the field that are not in the specified list.

### Examples
```
FIELD notlistin 'A,B'
not FIELD listin 'A,B'
```

### Syntax

```
TextField1 notlistin TextField2
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField1 | Text | Field, Constant | Search item | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField2 | Text | Field, Constant | Contains multiple items delimited by commas | No | 

### Result
Type: Boolean

1 if no item in the field is in the list; 0 otherwise.
