# recminnz<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Get the minimum value greater than zero for all records with the same key. 

### Description

Result will be zero if all values are zero or less than zero.

### Examples
```
recminnz MTDATE LOANID
```

### Syntax

```
recminnz NumField KeyField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field |  | No | 
KeyField | Text | Field |  | No | 

### Result
Type: Numeric

Minimum value greater than zero of all record values with same key
