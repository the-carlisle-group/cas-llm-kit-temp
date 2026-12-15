# rollbal<span style="float:right;font-size:14pt;"> - Financial</span>

Roll balance forward or backward to a specified date. To round to the nearest penny on each iteration (useful for tying out with a servicer), use a left argument to specify the first roll-to dates for forward and backward rolling.

### Examples
```
rollbal 16500000 8.420 125936.42 20040701 20040801 2
```

### Syntax

```
rollbal CurBal Rate Pmt PayThruDate RollToDate (Code|DaysInMonth DaysInYear)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CurBal | Numeric | Field, Constant | Current Balance | No | 
Rate | Numeric | Field, Constant | Interest rate | No | 
Pmt | Numeric | Field, Constant | Monthly payment | No | 
PayThruDate | Date | Field, Constant | Date for which current balance is applicable | No | 
RollToDate | Date | Field, Constant | Roll To Date | No | 
Code | Numeric | Field, Constant | 1=Actual/Actual 2=Actual/360 3=30/360 4=30/Actual | No | 
DaysInMonth | Numeric | Field, Constant | 30 or 0=actual | No | 
DaysInYear | Numeric | Field, Constant | 365 or 0=actual | No | 

### Result
Type: Numeric

Remaining Balance
