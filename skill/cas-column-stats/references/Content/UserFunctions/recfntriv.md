# recfntriv<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Combination of rec and fntriv. Get first non blank for all the records with the same key. 

### Description

Note: This produces a result for EVERY record that is a function of the other records.

### Examples
```
LOANID recfntriv LOANPURP
```

### Syntax

```
KeyField recfntriv TextField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
KeyField | Text | Field | Key | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field |  | No | 

### Result
Type: Text

First non-blank value of all records with the same key
