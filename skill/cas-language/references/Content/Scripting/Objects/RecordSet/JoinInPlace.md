# JoinInPlace
Method takes a RecordSet as its argument and joins the records from the argument to the current RecordSet.

The join is based on the fields specified by the Key property of each RecordSet. The key field in each record set must have the same data types.

Fields from the argument RecordSet will overwrite fields in the current RecordSet if they have the same name. However, field names in the argument RecordSet are pre-pended by the Name of the argument RecordSet during the join. This means that in general, if you have specified a Name property, fields will not be overwritten. If the name property is unspecified or '' then it is more likely that fields will have the same name and be overwritten.

The Key field in the current RecordSet is never overwritten.

Records in the current RecordSet that are not found in the argument RecordSet are padded with blanks or zeros.

If duplicate records appear in the current RecordSet, all are matched to the first record with the same key value found in the argument RecordSet. In other words, rows in the argument RecordSet are replicated as necessary to populate the current RecordSet. If duplicate records appear in the argument RecordSet, only the first one is used.

Note that the JoinInPlace method does not selectively "update" fields the way the CAS File Update facility does. There is no combining of data from two fields with the same name in two RecordSets. The JoinInPlace method essentially deletes and then adds an entire field if the names match.

Result RecordSet is a reference to the original RecordSet.

### Syntax
`RecordSet.JoinInPlace rs`

### Argument
rs - RecordSet

### Result 
RecordSet

### Example

```
Z←X.JoinInPlace Y
```
