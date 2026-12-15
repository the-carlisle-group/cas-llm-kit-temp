# recnumber<span style="float:right;font-size:14pt;"> - Sequential</span>

Assign group numbers to unique key values.

### Description

Assigns a sequential group number (1 to N) to each unique group in the key Field. All records with the same key value receive the same group number.

Trailing spaces are automatically removed from all values before processing. This ensures consistent grouping when working with fixed-width data formats.

By default, groups are numbered in the order they appear in the data. Use the left value to sort groups before numbering.

Standard alphabetic sorting (options 1-2) is case-sensitive. Text values with different capitalization are treated as separate groups. Uppercase letters (A-Z) come before lowercase letters (a-z) in the sort order.

Natural sorting (options 3-6) treats embedded numbers as numeric values, so 'Item1', 'Item2', 'Item10' sort in that order instead of 'Item1', 'Item10', 'Item2'. This matches how Windows Explorer and Excel sort files and data.

Natural sort options 3-4 are case-insensitive and group 'Apple' and 'apple' together, which is most common for business use. Options 5-6 are case-sensitive and sort uppercase before lowercase.

### Examples
```
recnumber STATE
recnumber STATE
1 recnumber STATE
2 recnumber STATE
3 recnumber PRODUCT
3 recnumber PRODUCT
3 recnumber VERSION
4 recnumber FILENAME
```

### Syntax

```
(SortOption) recnumber KeyField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SortOption | Numeric | Constant | 0 for order of appearance, 1 to sort down (Z-A), 2 to sort up (A-Z), 3 for natural sort up (case-insensitive), 4 for natural sort down (case-insensitive), 5 for natural sort up (case-sensitive), 6 for natural sort down (case-sensitive) | Yes | 0

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
KeyField | Text | Field | Text field to group by | No | 

### Result
Type: Numeric

Group number for each unique key value
