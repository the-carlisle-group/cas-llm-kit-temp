# if<span style="float:right;font-size:14pt;"> - Logical</span>

Returns one value if a condition is true and another value if it is false.

### Description

Note: CAS comes with many functions that make complex if-then logic unnecessary.

For example, to make sure a calculation result is non negative use: 0 max AMOUNT1-AMOUNT2 instead of :if (0 < AMOUNT1-AMOUNT2)(AMOUNT1-AMOUNT2)(0)

Results of both arguments must be the same data type.

### Examples
```
if (ORIGINATOR in 'BANKA') (ORIGDATE mplus 360) (MATURITY)
if (MARGIN gt 0) ('A') ('F')
```

### Syntax

```
if (ConditionExp) (ThenExp) (ElseExp)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ConditionExp | Text, Numeric, Boolean, Date | Field | Boolean expression to evaluate | Yes | 
ThenExp | Text, Numeric, Boolean, Date | Field, Constant | Value to return if condition is true | Yes | 
ElseExp | Text, Numeric, Boolean, Date | Field, Constant | Value to return if condition is false | Yes | 

### Result
Type: Text, Numeric, Boolean, Date

Merged ThenExp ElseExp
