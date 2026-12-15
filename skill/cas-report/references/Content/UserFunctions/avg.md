# avg<span style="float:right;font-size:14pt;"> - Summary, Statistical</span>

Average value of a field or expression (statistical mean).

### Examples
```
avg RATE
avg SPREAD plus INDEX
avg RATE (RATETYPE in 'F')
```

### Syntax

```
avg Field (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Field | Numeric | Field | Numeric field to be averaged. | No | 
SelectionStatement | Boolean | Field | Expression to select records that will be applied to the calculation. | Yes | 1

### Result
Type: Numeric

Statistical mean value.
