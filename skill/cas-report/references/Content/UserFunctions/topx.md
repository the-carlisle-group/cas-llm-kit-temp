# topx<span style="float:right;font-size:14pt;"> - Summary</span>

Returns the top Nth of the most frequently occurring records.

### Description

An error is raised if the index is out of bounds. This is intentional because returning a default value would make it impossible to distinguish between a valid Nth item and a default placeholder.

All outputs, except for option 3, return text results. Use the makenum function if numeric output is required. E.g. makenum 3 topx 3 STATE CURBAL

### Examples
```
1 topx 3 STATE CURBAL
1 topx 3 STATE
1 topx 3 STATE CURBAL (LIENPOS in '2')
```

### Syntax

```
ResultType topx Count TextField (Weight) ((SelectionStatement))
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultType | Numeric | Constant | See help below. | No | 

#### ResultType
Input|Description|Type
 -- |  -- |  --
1|Returns the Nth item as percentage text: e.g. 'NY(20%)'|Numeric Constant Integer
1.1|Returns the Nth item as percentage text (1 decimal place): e.g. 'NY(20.1%)'|Numeric Constant
2|Returns the Nth item as text: e.g. 'NY'|Numeric Constant Integer
3|Returns the Nth item as numeric percentage: e.g. 39.31|Numeric Constant
4|Returns the Nth item as text (whole numbers only): e.g. '23'|Numeric Constant
4.1|Returns the Nth item as text with specified decimal places: e.g. '23.1'|Numeric Constant

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Count | Numeric | Constant |  | No | 
TextField | Text | Field |  | No | 
Weight | Numeric | Field |  | Yes | 1
SelectionStatement | Boolean | Field | Selection statement to filter records. | Yes | 1

### Result
Type: Text, Numeric

Returns the top Nth values.
