# yield<span style="float:right;font-size:14pt;"> - Financial</span>

Calculate yield at the loan level.

### Examples
```
yield 107.88 6 9.5 360
```

### Syntax

```
yield Price Cpr Rate Term
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Price | Numeric | Field, Constant | Bond Price | No | 
Cpr | Numeric | Field, Constant | Constant Prepayment rate as annual percentage | No | 
Rate | Numeric | Field, Constant | Interest Rate | No | 
Term | Numeric | Field, Constant | Remaining Term in months | No | 

### Result
Type: Numeric

Cash flow yield
