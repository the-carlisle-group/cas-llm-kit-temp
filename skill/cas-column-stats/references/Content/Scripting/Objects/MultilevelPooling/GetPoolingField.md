# GetPoolingField
Creates a Field object containing the field break values and/or range buckets separated by a ‘/’ or specified delimiter. Code mapping is disabled, so codes will populate the field, not descriptions. 

### Syntax
`MultilevelPooling.GetPoolingField emptyString`

`MultilevelPooling.GetPoolingField delimiter`

### Argument
emptyString

delimiter - CharString
  > A character used as a separtion between field break values.

### Result
Field

### Example

```
rs ← CasSession.GetCurrentFile ''
mlp ← MultilevelPooling.New ''
mlp.RecordSet ← rs
mlp.AddFieldBreak 'STATE' 1
mlp.AddFieldBreak 'RATE' RateRange 
mlp.Execute ''
mlp_field ← mlp.GetPoolingField ''
```
