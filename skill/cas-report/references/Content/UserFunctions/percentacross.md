# percentacross<span style="float:right;font-size:14pt;"> - Summary</span>

Calculate a percentage across a row when used in a report, not up and down the column.

### Description

The first selection statement modifies the numerator.

The second, optional, statement modifies the denominator.

For a percentage based on the number of records, use a character field.

<h4>Example Column Statistics</h4>

#### Column Statistics Example
Description|Format|Expression
 -- |  -- |  --
Count|CI12|count LOANID
Count Florida|CI12|count LOANID (STATE eq 'FL')
Count Other|CI12|count LOANID (STATE ne 'FL')
Percent|Q&lt;%&gt;F7.2|percentacross CURBAL (STATE eq 'FL')
Percent Florida|Q&lt;%&gt;F7.2|percentacross CURBAL (STATE ne 'FL')

#### Example Result
Current Balance|Count|Count Florida|Count Other|<span style='display:block; text-align:right;'>Percent Florida</span>|<span style='display:block; text-align:right;'>Percent Other</span>| |<span style='display:block; text-align:right;'>Percent Total</span>
 -- |  -- |  -- |  -- |  -- |  -- |  -- |  --
0.01 to 50,000.00|980|33|947|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">3.84%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">96.16%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>
50,000.01 to 100,000.00|1,161|92|1,069|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">7.90%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">92.10%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>
100,000.01 to 150,000.00|316|18|298|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">5.58%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">94.32%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>
150,000.01 to 200,000.00|120|4|116|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">3.18%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">96.82%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>
200,000.01 to 250,000.00|39|0|39|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">0%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>
250,000.01 to 300,000.00|21|0|21|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">0%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>
300,000.01 >=|24|1|23|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">2.68%</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">97.32%</span>|<span style="display: block; text-align: center;">→</span>|<span style="background-color: #c8dff2; display: block; text-align: right; margin: -5px -8px; padding: 5px 8px;">100%</span>

### Examples
```
percentacross CURBAL (PROPTYPE in 'SF,SFD,SFA')
percentacross CURBAL (OWNOCC in 'P,S')
100 times (total CURBAL (OWNOCC in 'P,S')) divide total CURBAL
percentacross CURBAL (OWNOCC in 'P') (OWNOCC in 'S')
100 times (total CURBAL (OWNOCC in 'P')) divide total CURBAL (OWNOCC in 'S')
```

### Syntax

```
percentacross InputField (Numerator) (Denominator)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
InputField | Text, Numeric | Field |  | No | 
Numerator | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1
Denominator | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

100 x Selected Records / Total Records
