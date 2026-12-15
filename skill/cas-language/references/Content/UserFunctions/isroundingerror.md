# isroundingerror<span style="float:right;font-size:14pt;"> - Numeric</span>

Identify which values in a numeric field have floating-point rounding errors.

### Description

The isroundingerror function identifies which specific values in a numeric field appear to have rounding errors. These errors happen when decimal numbers that look like they should be exact (like 5.0, 0.1, or 123.45) are stored as slightly off values (like 4.9999999996, 0.0999999999, or 123.4499999998).

This function returns a list of results the same size as the input field, with 1 indicating values that have rounding errors and 0 indicating exact values. This allows you to identify and potentially fix or filter affected records.

The function uses a dual-threshold approach to distinguish between three types of values:

#### Decision Logic

 - Errors smaller than 0.000001 (beyond 6th decimal): Ignored as unavoidable floating-point storage artifacts. For example, 64411.090000000004 is off from 64411.09 by only 0.000000000004 - generally too tiny to matter
 - Errors between 0.000001 and 0.001 (6th to 3rd decimal): Flagged as problematic rounding errors worth investigating. For example, 4.9999996 is off from 5.0 by 0.0000004 - small but potentially large enough to affect comparisons and totals
 - Errors of 0.001 or larger (3rd decimal or earlier): Ignored as intentional precision (user has values with extra decimals). For example, 1234.567 is off from 1235 by 0.433 - this is likely just a number with extra decimals, not an error
This practical approach focuses on errors that are large enough to cause cumulative problems but small enough to be unintentional rather than deliberate precision.

The optional left value (MaxLevels) controls how thoroughly the function checks for rounding errors. Think of it as asking: could this number be trying to be a simpler number? For example, is 4.9999996 really meant to be 5? The function tries rounding each value to different levels: whole numbers, then one decimal place, then two, and so on. The default of 7 tries seven levels (0 through 6 decimal places). If a value does not look like a rounding error at any of those levels, the function moves on because the value is likely just a number with many decimal places, not a rounding error. The default typically handles most financial data including dollar amounts, interest rates, and percentages. Only increase it if your data uses very precise values with more than 6 meaningful decimal places.

#### Which decimal places are checked for each MaxLevels setting. A rounding error is only caught if its decimal place is checked.
Decimal place|Precision|Example error|Rounds to|MaxLevels 3|MaxLevels 7 (default)|MaxLevels 10|MaxLevels 17
 -- |  -- |  -- |  -- |  -- |  -- |  -- |  --
0|Whole numbers|4.9999999996|5|Yes|Yes|Yes|Yes
1|Tenths|0.0999999999|0.1|Yes|Yes|Yes|Yes
2|Hundredths|123.4499999998|123.45|Yes|Yes|Yes|Yes
3|Thousandths|1.2349999999|1.235|No|Yes|Yes|Yes
4|Ten-thousandths|0.00129999999|0.0013|No|Yes|Yes|Yes
5|Hundred-thousandths|0.000124999999|0.000125|No|Yes|Yes|Yes
6|Millionths|0.0000014999999|0.0000015|No|Yes|Yes|Yes
7|Ten-millionths|0.00000012999999|0.00000013|No|No|Yes|Yes
8|Hundred-millionths|0.000000014999999|0.000000015|No|No|Yes|Yes
9|Billionths|0.0000000012999999|0.0000000013|No|No|Yes|Yes
10|Ten-billionths|0.00000000012999999|0.00000000013|No|No|No|Yes
11|Hundred-billionths|0.000000000014999999|0.000000000015|No|No|No|Yes
12|Trillionths|0.0000000000012999999|0.0000000000013|No|No|No|Yes
13|Ten-trillionths|0.00000000000014999999|0.00000000000015|No|No|No|Yes
14|Hundred-trillionths|0.000000000000012999999|0.000000000000013|No|No|No|Yes

The function handles large fields by avoiding unnecessary detailed checks where possible. Zero values and exact integers are identified quickly and do not need further checking.

Note: The function automatically handles values from division and other calculations (like loan-to-value ratios or monthly interest amounts) that produce many decimal places but are typically not rounding errors. It does this by checking whether the error stays the same size when examining additional decimal places. A typical rounding error shows a consistent error at every level of precision, while a calculated value tends to show a shrinking error as more decimal places are examined.

Why some values with extra decimals are not flagged: A value like 64411.090000000004 might look like a rounding error because it has extra digits after the 09. However, the difference from 64411.09 is only 0.000000000004 (four trillionths). That is far smaller than the minimum threshold of 0.000001 (one millionth), so it is not flagged. Errors this small are generally too tiny to affect totals or comparisons in practice. No matter how high you set MaxLevels, this value will never be flagged because the issue is not which decimal place is checked, but that the error itself is too small to be flagged.

Use hasroundingerror for a quick yes or no check of the entire field, or isroundingerror to identify which specific records have errors.

### Examples
```
isroundingerror AMOUNT
10 isroundingerror BALANCE
sum isroundingerror RATE
```

### Syntax

```
(MaxLevels) isroundingerror NumericField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
MaxLevels | Numeric | Constant | Maximum number of decimal places to check, starting from 0 | Yes | 7

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumericField | Numeric | Field | Numeric field to check for rounding errors | No | 

### Result
Type: Numeric

Returns a boolean array with 1 for values that have rounding errors, 0 for exact values.
