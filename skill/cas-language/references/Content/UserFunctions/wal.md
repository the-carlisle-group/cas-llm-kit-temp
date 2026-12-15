# wal<span style="float:right;font-size:14pt;"> - Financial</span>

Calculates the weighted average life of a fixed-rate mortgage or bond.

### Examples
```
wal 9.5 360 
wal 9.5 180 360 
```

### Syntax

```
(CPR) wal IntRate Term (AmTerm) (Freq)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CPR | Numeric | Field, Constant | Constant Prepayment Rate | Yes | 0

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
IntRate | Numeric | Field, Constant | Interest rate | No | 
Term | Numeric | Field, Constant | Stated term | No | 
AmTerm | Numeric | Field, Constant | Amortization Term | Yes | Term
Frequency | Numeric | Field, Constant |  | Yes | 12

### Result
Type: Numeric
