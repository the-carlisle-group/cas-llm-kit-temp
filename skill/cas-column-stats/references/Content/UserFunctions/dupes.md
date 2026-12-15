# dupes<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Flag multiple occurrences (duplicates). Note: This does not take into account any selection criteria or omitted loans.

### Examples
```
2 dupes LOANID
5 dupes NAME
dupes LOANID
```

### Syntax

```
(NumOccur) dupes AnyField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumOccur | Numeric | Field, Constant | Minimum number of occurrences to flag | Yes | 2

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
AnyField | Numeric, Text, Boolean, Date | Field, Constant | Data | No | 

### Result
Type: Boolean

1=Duplicate, 0=Not a duplicate
