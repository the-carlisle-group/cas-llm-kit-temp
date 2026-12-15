# dtm<span style="float:right;font-size:14pt;"> - Date</span>

Convert a date to a 'month' serial number for date arithmetic. The result is the number of months since time 0.

### Examples
```
(dtm PTDATE) minus (dtm FPDATE)
```

### Syntax

```
dtm DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | Date field to convert (YYYYMMDD) | No | 

### Result
Type: Numeric

Number of months since time 0
