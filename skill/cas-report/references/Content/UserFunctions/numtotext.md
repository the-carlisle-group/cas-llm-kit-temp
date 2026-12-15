# numtotext<span style="float:right;font-size:14pt;"> - Text</span>

Convert a Numeric Field to a Text Field with full precision

### Description

Converts a Numeric Field to a Text Field using maximum precision, preserving as many significant digits as possible from the stored value. By default, up to 17 significant digits are preserved. An optional left value specifies a different precision between 1 and 17.

If the Field is already Text, it is returned unchanged.

Decimal places are only included when the stored value has them. Whole numbers like 100 will not include a decimal point.

Numbers are stored internally with about 15 to 17 significant digits of precision. If the requested precision exceeds the internal precision, low order digits are replaced by an underscore (_). Very low precision values may produce scientific notation for large numbers. For example, a precision of 1 may display 30 as 3E1.

To format numbers for display purposes, such as a fixed number of decimal places, commas, or currency, use fmt or makechar with a format string instead.

### Examples
```
numtotext RATE
15 numtotext RATE
10 numtotext BALANCE
```

### Syntax

```
(Precision) numtotext NumField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Precision | Numeric | Constant | Number of significant digits (1-17) | Yes | 17

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Field, Constant | Numeric data to convert | No | 

### Result
Type: Text

Text representation of the Numeric Field
