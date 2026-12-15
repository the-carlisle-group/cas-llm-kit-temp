# topxselect<span style="float:right;font-size:14pt;"> - Relational</span>

Returns a boolean selection of records matching the Nth most frequently occurring value.

### Description

Returns a boolean selection of records matching the Nth most frequently occurring value. Use negative Index to select from the bottom (least frequent) values.

Unlike topx, this function returns all-false (no records selected) if the index exceeds the unique count, rather than raising an error. This is useful for conditional filtering.

### Examples
```
topxselect 3 STATE
topxselect 3 STATE CURBAL
topxselect 3 STATE CURBAL (LIENPOS in '2')
topxselect -1 STATE
```

### Syntax

```
topxselect Index TextField (Weight) ((SelectionStatement))
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Index | Numeric | Constant | Position in the frequency ranking. Negative for bottom (least frequent). | No | 
TextField | Text | Field | Field to analyze for frequency. | No | 
Weight | Numeric | Field | Weight for each record (default 1). | Yes | 1
SelectionStatement | Boolean | Field | Selection statement to filter records. | Yes | 1

### Result
Type: Boolean

Boolean selection of records matching the Nth value. Returns all-false if index exceeds unique count.
