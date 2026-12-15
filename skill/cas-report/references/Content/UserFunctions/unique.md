# unique<span style="float:right;font-size:14pt;"> - Summary</span>

Number of unique items in a field.

### Examples
```
unique NAME 
unique LOANID (STATUS in 'R')
```

### Syntax

```
unique Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Text | Field | Field to evaluate unique count. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Number of unique items in the field.
