# topselect<span style="float:right;font-size:14pt;"> - Relational</span>

Returns a boolean selection of records matching the top N most frequently occurring values.

### Description

Returns a boolean selection of records matching the top N most frequently occurring values. Use negative Count to select bottom (least frequent) values.

This function is useful for filtering records to include only those matching the most (or least) common values in a field.

### Examples
```
topselect 3 STATE
topselect 3 STATE CURBAL
topselect 3 STATE CURBAL (LIENPOS in '2')
topselect (-2) STATE
```

### Syntax

```
topselect Count TextField (Weight) ((SelectionStatement))
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Count | Numeric | Constant | Number of top values to select. Negative for bottom (least frequent). | No | 
TextField | Text | Field | Field to analyze for frequency. | No | 
Weight | Numeric | Field | Weight for each record (default 1). | Yes | 1
SelectionStatement | Boolean | Field | Selection statement to filter records. | Yes | 1

### Result
Type: Boolean

Boolean selection of records matching the top N values.
