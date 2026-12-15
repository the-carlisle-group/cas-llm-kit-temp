# dayfix<span style="float:right;font-size:14pt;"> - Date</span>

Reset the days in a date to the last day of the month if too high or to the first day of the month if too low.

### Examples
```
dayfix MTDATE
dayfix 19971235
dayfix 19971222
```

### Syntax

```
dayfix DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | Date field to fix (YYYYMMDD) | No | 

### Result
Type: Date

Dates with last day of the month if day too high.
