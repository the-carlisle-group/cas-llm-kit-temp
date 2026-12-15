# toprange<span style="float:right;font-size:14pt;"> - Summary</span>

Returns statistics on the most frequently occurring records for a range of positions.

### Description

Returns statistics on a range of the most frequently occurring values, from position LowIndex to HighIndex.

If the range exceeds the unique count, it caps at the maximum available (like top).

### Examples
```
2 toprange 2 4 STATE
1 toprange 2 4 STATE
3 toprange 2 4 STATE
2 toprange 2 4 STATE CURBAL
```

### Syntax

```
ResultType toprange LowIndex HighIndex TextField (Weight) ((SelectionStatement))
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultType | Numeric | Constant | See help below. | No | 

#### ResultType
Input|Description|Type
 -- |  -- |  --
1|Returns percentage text: e.g. 'TX(25%),NY(18%),FL(12%)'|Numeric Constant Integer
1.1|Returns percentage text (1 decimal place): e.g. 'TX(25.0%),NY(18.0%),FL(12.0%)'|Numeric Constant
2|Returns text: e.g. 'TX,NY,FL'|Numeric Constant Integer
3|Returns numeric cumulative percentage for range: e.g. 55|Numeric Constant Integer

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LowIndex | Numeric | Constant | Lower bound of range (positive integer). | No | 
HighIndex | Numeric | Constant | Upper bound of range (positive integer). | No | 
TextField | Text | Field | Text field to analyze for frequency. | No | 
Weight | Numeric | Field | Weight for each record (default 1). | Yes | 1
SelectionStatement | Boolean | Field | Selection statement to filter records. | Yes | 1

### Result
Type: Text

Listing of values in the specified range.
