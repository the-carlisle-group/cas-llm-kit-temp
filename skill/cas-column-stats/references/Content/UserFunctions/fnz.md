# fnz<span style="float:right;font-size:14pt;"> - Arithmetic</span>

Return first non-zero value from a list of fields or expressions.

### Examples
```
fnz 0 3 4
fnz 0 0
fnz CURBAL ORIGBAL
fnz MTDATE (FPDATE mplus ORIGTERM) (FPDATE3 plus 60)
fnz RATE1 RATE2 RATE3 RATE4
```

### Syntax

```
fnz Field1 Field2 Field3
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field1 | Numeric | Field, Constant | First numeric field or expression | No | 
Field2 | Numeric | Field, Constant | Second numeric field or expression | Yes | 
Field3 | Numeric | Field, Constant | Optional third numeric field or expression | Yes | 

### Result
Type: Numeric

Non-zero unless all fields are 0
