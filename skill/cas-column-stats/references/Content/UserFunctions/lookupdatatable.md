# lookupdatatable<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Look up a value in a 2D Data Table by matching column and row criteria

### Description

Looks up a value in a 2D Data Table by matching column and row values against the table's column headers and row headers. The first column in the Data Table defines the row headers (text or numeric ranges). The remaining column names define the column headers.

When no match is found for a given row or column value, a fill value is returned: 0 for numeric tables and a blank for text tables. No error is signalled for unmatched values.

Text headers are matched case-sensitively. Numeric range headers must be defined low-to-high (e.g. '10-20'). A single number (e.g. '20') is treated as a point range matching only that exact value.

Numeric range boundaries are inclusive: a value of exactly 10 matches a header '10-20'. Ranges must not overlap - adjacent ranges sharing a boundary (e.g. '0-10' and '10-20') are considered overlapping and will produce an error.

All required ranges must be explicitly defined in the Data Table. There is no support for open-ended ranges such as less than 5 or greater than 10. Negative ranges are not supported. Values outside all defined ranges return the fill value.

When using numeric ranges with decimal boundaries (e.g. '4.01-5' and '5.01-6'), the lookup values must be rounded to the same precision as the range boundaries. For example, a value of 5.001 falls between the ranges '4.01-5' and '5.01-6' and will not match either range. Use the round function to round the values before passing them to lookupdatatable.

Data Table row headers are always stored as text. This function automatically interprets valid range headers as numbers, so numeric range matching works correctly.

Row and column axes are independently text or numeric, auto-detected from the lookup values. Rows can be text labels while columns are numeric ranges, or vice versa.

When TableRowSource is 1, row matching uses the first Data Table column instead of the row-header labels. In that mode, the first column is treated as the row source and is not used as a data value column for lookup. The user is responsible for making sure the first column contains values with the correct type and format for the intended row matching.

### Examples
```
lookupdatatable 'RateTable' TERM LTV 0
lookupdatatable 'PricingGrid' COUPON BALANCE 0
lookupdatatable 'PricingGrid' (round FICO) (.01 round LTV) 0
lookupdatatable 'PricingGrid' COUPON BALANCE 1
```

### Syntax

```
lookupdatatable TableName ColumnValues RowValues TableRowSource
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TableName | Text | Constant | Name of the Data Table to look up | No | 
ColumnValues | Text, Numeric | Field, Constant | Column (X-axis) values to look up | No | 
RowValues | Text, Numeric | Field, Constant | Row (Y-axis) values to look up | No | 
TableRowSource | Numeric | Constant | Row source selector: 0 uses row headers, 1 uses the first Data Table column | No | 0

### Result
Type: Text, Numeric

The value from the Data Table matching the given column and row values. Returns a fill value (0 or blank) when no match is found.
