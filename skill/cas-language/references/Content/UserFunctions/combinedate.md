# combinedate<span style="float:right;font-size:14pt;"> - Date</span>

Combine separate year, month, and day fields into a single date field.

### Examples
```
combinedate ORIGYY ORIGMM ORIGDD 
combinedate 2001 3 14
```

### Syntax

```
combinedate YearField MonthField DayField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
YearField | Numeric | Constant, Field | 2-digit or 4-digit year (yy or yyyy) | No | 
MonthField | Numeric | Constant, Field | Month (1-12) | No | 
DayField | Numeric | Constant, Field | Day of month (1-31) | No | 

### Result
Type: Date

DATE field YYYYMMDD
