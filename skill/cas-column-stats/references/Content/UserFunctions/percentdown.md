# percentdown<span style="float:right;font-size:14pt;"> - Group</span>

Calculate the percentage of the total of the current group.

### Description

Use a text field or percentbycount when getting the percentage of buckets. When a numeric field is used, the actual values will be used to weight the result.

The first optional selection criteria modifies the NUMERATOR.

The second optional selection criteria modifies the DENOMINATOR

This is a 'column oriented' percentage, and as such, is additive. See the function 'pct' for a 'row oriented' percentage.

<h4>Example Column Statistics</h4>

#### Column Statistics Example
Description|Format|Expression
 -- |  -- |  --
Count|CI12|count LOANID
Percent Down|Q&lt;%&gt;F7.2|percentdown CURBAL

#### Example Result
Current Balance|Count|<span style='display:block; text-align:right;'>Percent Down</span>
 -- |  -- |  --
0.01 to 50,000.00|980|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">16.98%</span>
50,000.01 to 100,000.00|1,161|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">40.63%</span>
100,000.01 to 150,000.00|316|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">18.94%</span>
150,000.01 to 200,000.00|120|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">10.33%</span>
200,000.01 to 250,000.00|39|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">4.28%</span>
250,000.01 to 300,000.00|21|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">2.91%</span>
300,000.01 >=|24|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">5.93%</span>
Total:|2661|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>

### Examples
```
percentdown CURBAL
percentdown CURBAL (DELQ eq 1)
percentdown CURBAL (DELQ eq 1) (DELQ eq 1)
percentdown CURBAL (DELQ eq 1) (DELQ gt 0)
percentdown LOANID
percentdown NAME (STATUS in 'C')
```

### Syntax

```
percentdown Field (Numerator) (Denominator)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric, Text | Field | Numeric field to be evaluated. | No | 
Numerator | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1
Denominator | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Percentage of total of current group
