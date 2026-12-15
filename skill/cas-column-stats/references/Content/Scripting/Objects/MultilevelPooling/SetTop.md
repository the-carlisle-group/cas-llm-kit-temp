# SetTop
Allows a field break to be arranged in a specific number of buckets based on most loan counts or weight of a based field.

The SetTop method allows a field to break by a number assign as the Top item instead of breaking by all the possible unique values in the field. A based field(numeric) is an optional argument that acts as a weight field.

### Syntax
`MultilevelPooling.SetTop fieldName topNum weightField [otherLabel]`

### Argument
fieldName - CharString

> Name of field break

topNum - Numeric 

> Top bucket count

weightField - CharString

> Name of numeric field
 

> empty string if no weight field needed

[otherLabel] - CharString

> Custom label for the 'Other' bucket

### Sample

```
 mlp.AddFieldBreak 'STATE' 1
 mlp.AddFieldBreak 'PROPTYPE' 1
 mlp.AddFieldBreak 'OWNOCC'
 mlp.SetTop 'STATE' 5 'CURBAL' 'More'
 mlp.SetTop 'PROPTYPE' 3 '' 'The Rest'
 mlp.SetTop 'OWNOCC' 2 ''
 mlp_rs ← mlp.Execute ''
 ```
