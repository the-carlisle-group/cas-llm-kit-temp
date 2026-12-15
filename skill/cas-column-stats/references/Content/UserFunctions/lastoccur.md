# lastoccur<span style="float:right;font-size:14pt;"> - Relational</span>

Flag the last occurrence of each item in a field. When a field value repeats two or more times, flags the last occurrence.

### Examples
```
lastoccur LOANID
lastoccur 2 3 4 4 1 2 1 3
```

### Syntax

```
lastoccur AnyField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
AnyField | Numeric, Text, Date, Boolean | Field |  | No | 

### Result
Type: Boolean

 1 = last occurrence; 0 = other occurrence
