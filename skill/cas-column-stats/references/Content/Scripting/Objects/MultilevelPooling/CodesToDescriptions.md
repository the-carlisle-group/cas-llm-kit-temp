# CodesToDescriptions
Indicate if field code values or defined descriptions will appear in the pooling table result. Default is to show description.

### Syntax
`MLP.CodesToDescriptions ← showDescriptions`

### Arguments
showDescriptions - Boolean

>Value|Description
>--|--
>0|False
>1|True

### Result
N/A

### Example

```
mlp ← MultilevelPooling.New ''
mlp.CodesToDescriptions ← Boolean.New 1
```
