# eom<span style="float:right;font-size:14pt;"> - Date</span>

Compute end of month from a date. Also handles leap years.

### Examples
```
eom PTDATE
eom 19971218
eom 19980201
eom 19960201
```

### Syntax

```
eom DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant |  | No | 

### Result
Type: Date

 yyyymmxx xx = 31, 30, 29 or 28 as appropriate
