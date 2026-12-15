# firstoccur<span style="float:right;font-size:14pt;"> - Relational</span>

Flag first occurrence of each item in a field.

### Examples
```
firstoccur LOANID
firstoccur 2 3 4 4 2 1 3
```

### Syntax

```
firstoccur AnyField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
AnyField | Numeric, Date, Text, Boolean | Field |  | No | 

### Result
Type: Boolean

 1 = first occurrence; 0 = subsequent occurrence
