# sln<span style="float:right;font-size:14pt;"> - Financial</span>

Compute straight-line depreciation on an asset.

### Examples
```
sln 30000 7500 10
```

### Syntax

```
sln Cost Salvage Life
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Cost | Numeric | Field, Constant | Initial Cost of the asset | No | 
Salvage | Numeric | Field, Constant | Value at the end of the depreciation | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Life | Numeric | Field, Constant | Useful life of the asset | No | 

### Result
Type: Numeric
