# ulivalidate<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Checks if a ULI with a check digit is valid.

### Description

<a href="https://www.govinfo.gov/content/pkg/CFR-2016-title12-vol8/xml/CFR-2016-title12-vol8-part1003.xml" target="_blank">Click here to see govinfo.gov for details.</a>

### Examples
```
validzip '18510' 'PA'  
```

### Syntax

```
ulivalidate LEIIDCD
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LEIIDCD | Text | Field, Constant | Character field containing an LEI+ID+CHECKDIGIT | No | 

### Result
Type: Boolean

1 = Valid, 0 = Invalid
