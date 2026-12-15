# okdate<span style="float:right;font-size:14pt;"> - Date</span>

Check for a valid date. Must be between 1900/01/01 and 2099/12/31

### Examples
```
okdate 20010315
okdate 0
okdate ORIGDATE
```

### Syntax

```
okdate DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant |  | No | 

### Result
Type: Boolean

1 = Date valid; 0 = Date not valid
