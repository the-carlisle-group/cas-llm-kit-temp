# ibmstate<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Convert IBM State Codes ('01', '02', etc.) to standard 2-character postal codes.

### Examples
```
ibmstate '02'
ibmstate STATECODE
```

### Syntax

```
ibmstate StateCode
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
StateCode | Text | Field, Constant | IBM state code (&#39;01&#39;, &#39;02&#39;, etc.) | No | 

### Result
Type: Text

 two-character postal code
