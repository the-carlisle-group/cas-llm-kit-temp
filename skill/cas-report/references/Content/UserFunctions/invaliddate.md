# invaliddate<span style="float:right;font-size:14pt;"> - Date</span>

Check for an invalid date. Returns 1 if date is 0, blank, or outside the range 1900/01/01 to 2099/12/31.

### Description

The invaliddate function checks if a date value is invalid. An invalid date is one that is 0, blank, or outside the range of 1900/01/01 to 2099/12/31. It returns 1 for invalid dates and 0 for valid dates. This function replaces the need to use 'not validdate' or 'not okdate'.

This function provides a clearer alternative to using 'not validdate' or 'not okdate' in expressions.

### Examples
```
invaliddate 20010315
invaliddate 0
invaliddate 18991231
invaliddate ORIGDATE
```

### Syntax

```
invaliddate DateField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
DateField | Date | Field, Constant | Date value to validate | No | 

### Result
Type: Boolean

1 = Date invalid; 0 = Date valid
