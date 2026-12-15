# dtoq<span style="float:right;font-size:14pt;"> - Date</span>

Convert a date field to a character field showing the quarter.

### Examples
```
 dtoq ORIGDATE
 dtoq 19971231
```

### Syntax

```
dtoq DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | Date field to convert to quarter (YYYYMMDD) | No | 

### Result
Type: Text

yyQn = 1,2,3 or 4
