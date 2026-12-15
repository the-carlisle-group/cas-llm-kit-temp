# ipmt<span style="float:right;font-size:14pt;"> - Financial</span>

Compute the interest payment for a particular period.

### Examples
```
ipmt 9.5 180 360 100000
ipmt 9.5 180 360 100000 50000 1
```

### Syntax

```
ipmt Rate Period Nper OrigBal (Balloon)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Rate | Numeric | Field, Constant | Annual interest rate | No | 
Period | Numeric | Field, Constant | Period for which to calculate interest | No | 
Nper | Numeric | Field, Constant | Total number of payment periods | No | 
OrigBal | Numeric | Field, Constant | Original balance | No | 
Balloon | Boolean | Field, Constant | Future value or balloon payment | Yes | 

### Result
Type: Numeric

Amount of interest paid
