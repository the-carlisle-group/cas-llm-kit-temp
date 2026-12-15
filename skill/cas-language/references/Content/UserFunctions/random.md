# random<span style="float:right;font-size:14pt;"> - Relational</span>

Generate a random sample of records.

### Examples
```
random 5 
random 1000000 CURBAL 
random 5 (STATE in 'VA')
random 1000000 CURBAL (STATE in 'VA')  
random 5 STATE 
random 1000000 CURBAL STATE 
```

### Syntax

```
random TargetValue (Weight) (SelectionStatement|Grouping)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
NumField | Numeric | Constant | Target value or percent | No | 
Weight | Numeric | Field | Weighting Factor | Yes | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1
Grouping | Text | Field | Match target in each group. | Yes | 

### Result
Type: Boolean
