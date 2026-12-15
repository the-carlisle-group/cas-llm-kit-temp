# getlimitsjumbo<span style="float:right;font-size:14pt;"> - Financial</span>

Return the jumbo limit for a ZIP code.

### Description

Data valid up to and including 2024.

### Examples
```
getlimitsjumbo ZIPCODE UNITS
```

### Syntax

```
(OrigDate) getlimitsjumbo ZipCode Units
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
OrigDate | Date | Constant | Date (Default is today.) | Yes | today

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ZipCode | Text | Field, Constant | Valid U.S. ZIP code. | No | 
Units | Numeric | Field, Constant | Number of Units | No | 

### Result
Type: Numeric
