# count<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Count number of records.

### Examples
```
count LOANID
count LOANID (PROPTYPE in 'SF')
```

### Syntax

```
count Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Text, Numeric | Field | Any field to be counted. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Number of records.
