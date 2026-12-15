# recavg<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Average for unique values of a key field.

### Description

Note: This produces a result for EVERY record that is a function of the other records.

### Examples
```
recavg CURBAL LOANID
```

### Syntax

```
recavg NumField KeyField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field |  | No | 
KeyField | Numeric | Field |  | No | 

### Result
Type: Numeric

Average of all record values with same key
