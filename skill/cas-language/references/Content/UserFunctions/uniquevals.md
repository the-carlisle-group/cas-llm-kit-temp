# uniquevals<span style="float:right;font-size:14pt;"> - Summary</span>

Lists all (or some) unique values.

### Examples
```
uniquevals PROPTYPE 
3 uniquevals PROPTYPE 
```

### Syntax

```
(MaxCount) uniquevals TextField (SortFlag)(Selection)
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
MaxCount | Numeric | Field, Constant | Maximum number of values to display | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
AnyField | Text | Field, Constant | Raw Data | No | 
SortFlag | Boolean | Constant | Sort Flag 0=No sort; 1=Sort ascending; 2=Sort descending | Yes | 0
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Text

List of unique values separated by commas.
