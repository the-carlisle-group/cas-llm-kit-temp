# GetFieldRangeItem
Returns a Range object instance with preoperties retrieved from a speicific Field Range CAS item. This method does not set Range.Field property.  It is necessary to set the Field property to the result Range object instance.

The method takes one argument: a Field Range item.

### Syntax
`Range.FromFieldRangeItem fieldRangeItem`

### Arguments
fieldRangeItem - Field Range CAS item resulting from CASItems.GetItem

### Result
Range

### Example
```
RS ← CasSession.GetCurrentFile ''
FRI← RS.GetItem '\System Folders\Field Ranges\DateRange'
RNG ← Range.FromFieldRangeItem FRI
RNG.Field ← RS.GetField 'MTDATE'
RNG.ApplyRange''

```
