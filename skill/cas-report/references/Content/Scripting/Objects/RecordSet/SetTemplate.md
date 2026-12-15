# SetTemplate

The SetTemplate method takes a RecordSet or CasItems object, or a file name, as its argument and copies in the CAS items to the current RecordSet. For example, to copy all of the CAS items from RecordSet Q into P:

### Syntax
`RecordSet.SetTemplate rs`

### Arguments
rs - RecordSet

### Example

```
P.SetTemplate Q
```

Or from a CAS file:

### Example

```
P.SetTemplate 'c:\ports\my_template.cas'
```

Setting the template makes it easier to run reports in a RecordSet using the RunReport method.
