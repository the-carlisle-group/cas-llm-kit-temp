# price<span style="float:right;font-size:14pt;"> - Financial</span>

Price at loan level.

### Examples
```
price 8.25 6 9.5 360
```

### Syntax

```
price Cfy Cpr Rate Term
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Cfy | Numeric | Field, Constant | Cash Flow Yield | No | 
Cpr | Numeric | Field, Constant | Constant Prepayment Rate as annual percentage | No | 
Rate | Numeric | Field, Constant | Interest Rate as a percentage | No | 
Term | Numeric | Field, Constant | Remaining Term in months | No | 

### Result
Type: Numeric

 Price of loan (par=$100.00)
