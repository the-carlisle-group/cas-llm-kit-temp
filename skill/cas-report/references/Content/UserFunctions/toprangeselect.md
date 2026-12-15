# toprangeselect<span style="float:right;font-size:14pt;"> - Relational</span>

Returns a boolean selection of records matching a range of most frequently occurring values.

### Description

Returns a boolean selection of records matching a range of most frequently occurring values, from position LowIndex to HighIndex.

If the range exceeds the unique count, it selects up to the maximum available (like topselect).

### Examples
```
toprangeselect 2 5 STATE
toprangeselect 2 5 STATE CURBAL
toprangeselect 2 5 STATE CURBAL (LIENPOS in '2')
```

### Syntax

```
toprangeselect LowIndex HighIndex TextField (Weight) ((SelectionStatement))
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LowIndex | Numeric | Constant | Lower bound of range (positive integer). | No | 
HighIndex | Numeric | Constant | Upper bound of range (positive integer). | No | 
TextField | Text | Field | Field to analyze for frequency. | No | 
Weight | Numeric | Field | Weight for each record (default 1). | Yes | 1
SelectionStatement | Boolean | Field | Selection statement to filter records. | Yes | 1

### Result
Type: Boolean

Boolean selection of records matching values in the specified range.
