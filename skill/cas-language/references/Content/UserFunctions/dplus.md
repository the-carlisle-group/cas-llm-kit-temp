# dplus<span style="float:right;font-size:14pt;"> - Date</span>

Add days to a date on an actual day count basis. If Date1 is not a legal date, result is 0.

### Examples
```
ASOFDATE dplus 15
PTDATE dplus 45
```

### Syntax

```
Date1 dplus Days
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Date1 | Date | Field, Constant | Original Date | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Days | Numeric | Field, Constant | Number of days | No | 

### Result
Type: Date

Date n days from original
