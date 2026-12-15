# rectotal<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Total a field for unique values of a key field.

### Description

This produces a result for EVERY record that is a function of the other records.

### Examples
```
rectotal CURBAL LOANID
rectotal 1 LOANID
```

### Syntax

```
rectotal NumField KeyField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field |  | No | 
KeyField | Numeric | Field |  | No | 

### Result
Type: Numeric

Total of all record values with same key
