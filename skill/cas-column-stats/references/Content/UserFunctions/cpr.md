# cpr<span style="float:right;font-size:14pt;"> - Financial</span>

Calculate average prepayment rate for a pool of loans.

### Examples
```
cpr ORIGBAL CURBAL RATE AGE TERM
```

### Syntax

```
(Flag) cpr OrigBal CurBal Rate Age Term (PandI)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Flag | Numeric | Constant | 0 = Summary and 1 = Record by record. | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
OrigBal | Numeric | Field, Constant | Original balance dollar amount | No | 
CurBal | Numeric | Field, Constant | Current ballance dollar amount | No | 
Rate | Numeric | Field, Constant | Interest rate | No | 
Age | Numeric | Field, Constant | Age of loans in months (seasoning) | No | 
Term | Numeric | Field, Constant | Original term of mortgage | No | 
PandI | Numeric | Field, Constant | Monthly payment | Yes | 

### Result
Type: Numeric
