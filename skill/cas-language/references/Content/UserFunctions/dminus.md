# dminus<span style="float:right;font-size:14pt;"> - Date</span>

Subtract days from a date on an actual day count basis. If Date1 is not a legal date, result is 0.

### Examples
```
PTDATE dminus 10
NRADATE dminus DAYS
```

### Syntax

```
Date1 dminus DaysCount
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date1 | Date | Field, Constant | Original Date | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DaysCount | Numeric | Field, Constant | Number of days | No | 

### Result
Type: Date

Date n days before original date.
