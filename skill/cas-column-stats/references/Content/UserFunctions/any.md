# any<span style="float:right;font-size:14pt;"> - Summary</span>

Select any value from each category. Note: If all values are the same, this is equivalent to low, high, mode, etc.

### Examples
```
any PROPTYPE
any MTDATE (STATE in 'CA')
```

### Syntax

```
any Field
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Boolean, Date, Text, Numeric | Field | Any data field. | No | 

### Result
Type: Boolean, Date, Text, Numeric

First value of input field as a summary.
