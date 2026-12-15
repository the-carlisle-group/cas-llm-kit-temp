# top<span style="float:right;font-size:14pt;"> - Summary</span>

Returns statistics on the most frequently occurring records.

### Examples
```
1 top 3 STATE CURBAL
1 top 3 STATE
1 top 3 STATE CURBAL (LIENPOS in '2')
```

### Syntax

```
ResultType top Count TextField (Weight) ((SelectionStatement))
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultType | Numeric | Constant | See help below. | No | 

#### ResultType
Input|Description|Type
 -- |  -- |  --
1|Returns percentage text: e.g. 'NY(20%),NJ(15%),CT(11%)'|Numeric Constant Integer
1.1|Returns percentage text (1 decimal place): e.g. 'NY(20.1%),NJ(15.2%),CT(10.7%)'|Numeric Constant
2|Returns text: e.g. 'NY,NJ,CT'|Numeric Constant Integer
3|Returns top N items as numeric cumulative percentage: e.g. 46.234|
4|Returns top N items as text (whole numbers only): e.g. '23,42'|
4.1|Returns top N items as text with specified decimal places: e.g. '23.1,43.3'|

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Count | Numeric | Constant |  | No | 
TextField | Text | Field |  | No | 
Weight | Numeric | Field |  | Yes | 1
SelectionStatement | Boolean | Field | Selection statement to filter records. | Yes | 1

### Result
Type: Text, Numeric

Listing of the top values.
