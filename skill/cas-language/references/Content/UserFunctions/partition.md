# partition<span style="float:right;font-size:14pt;"> - Sequential</span>

Partition a weighted list into approximately n equal parts

### Examples
```
3 partition 65 34 38 21 33 1 91 78 39 72
```

### Syntax

```
(PartitionCount) partition Weights
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
PartitionCount | Numeric | Field, Constant | Number of Partitions | Yes | 2

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Weights | Numeric | Field | Weights | No | 

### Result
Type: Numeric

Groupings (1, 2, 3... n)
