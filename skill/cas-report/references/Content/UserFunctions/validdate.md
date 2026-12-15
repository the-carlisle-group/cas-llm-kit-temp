# validdate<span style="float:right;font-size:14pt;"> - Date</span>

Check for a valid date. Must be between 1900/01/01 and 2099/12/31.

### Description

The validdate function checks if a date value is valid. A valid date must be between 1900/01/01 and 2099/12/31. It returns 1 for valid dates and 0 for invalid dates. This function replaces the need to use 'not invaliddate' or 'not okdate'.

This function replaces the informal `okdate` function

### Examples
```
validdate 20010315
validdate 0
validdate 18991231
validdate ORIGDATE
```

### Syntax

```
validdate DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | Date value to validate | No | 

### Result
Type: Boolean

1 = Date valid; 0 = Date not valid
