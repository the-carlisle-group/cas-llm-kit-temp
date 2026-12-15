# vlookup<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Searches for a value in one column of a table, then returns a value in the same row from another column.

### Description

By default, the table must be sorted in ascending order.

 - If a row or column does not exist, pad with zero or blank.
 - If only one key is specified, select from the dimension that has multiple items.
 - If the lookup keys are all positive, a first row of zero will be appended to the data table.
 - A numeric lookup key of zero will always return zero.
 - No zero append will occur if negative keys exist.

### Examples
```
'DivScore' vlookup 1.5 'EUS' 'DIVSCORE' 
```

### Syntax

```
'TableArray' vlookup LookupValue 'IndexColumn' 'ResultColumn' (RangeLookup)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TableArray | Text | Field, Constant | Name of User Defined Table | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LookupValue | Text | Field, Constant | Lookup value | No | 
IndexColumn | Text | Field, Constant | Index Column | No | 
ResultColumn | Text | Field, Constant | Result Column | No | 
RangeLookup | Numeric | Field, Constant | See help below... | Yes | 0 for Numeric or 1 for Text

#### RangeLookup
Value|Description
 -- |  --
0|Find the closest match. First item greater than or equal to value. Use the first item for anything less or the last item for anything greater than an existing value.
1|Find exact match or return 0.
2|Interpolate
3|Select
4|Previous non-zero match.
5|Next non-zero match.

### Result
Type: Text

Interpolated value from the result column.
