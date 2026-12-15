# percentc<span style="float:right;font-size:14pt;"> - Group</span>

Calculate the cumulative percentage of the total down a column of groups.

### Description

Each row adds the current group's percentage to those of all preceding groups in report order. A Numeric field uses the sum of its values. A Text field counts records.

The first selection applies to the numerator and the second to the denominator. Use percent for each group's share alone or pct for a percentage across a row.

### Examples
```
percentc CURBAL
percentc CURBAL (DELQ eq 1)
percentc CURBAL (DELQ eq 1) (DELQ eq 1)
percentc CURBAL (DELQ eq 1) (DELQ gt 0)
percentc LOANID
percentc NAME (STATUS in 'C')
```

### Syntax

```
percentc (NumField∣TextField) (BoolExpr1) (BoolExpr2)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field, Constant |  | Yes | 
TextField | Text | Field, Constant |  | No | 
BoolExpr1 | Boolean | Field, Constant |  | Yes | 
BoolExpr2 | Boolean | Field, Constant |  | Yes | 

### Result
Type: Numeric

Cumulative percentage through the current group.
