# Execute
Returns the cross tabulation as a RecordSet. The row labels in the result are Text, even when the input row Field is Numeric. To match on a numeric key later, convert the labels in the result with [ToNumericField](#Content/Scripting/Objects/Field/ToNumericField). Check that they are complete, distinct numbers first: invalid text converts to zero. Copying a key Field from the input by position can attach a result to the wrong row.

[KeepZeroColumns](#Content/Scripting/Objects/CrossTab/KeepZeroColumns) controls whether an entirely blank column appears. [NullValue](#Content/Scripting/Objects/CrossTab/NullValue) controls what is stored in an empty cell of a column that does appear. For date columns, use `ct.NullValue ← 0` if zero means no date in your file.

### Syntax
`CrossTab.Execute emptyString`

### Argument
emptyString

### Result
RecordSet

### Example

```
rs ← CasSession.GetCurrentFile ''
item ← RS.GetItem '\Monthly Data\Import'
ct ← CrossTab.New ''
ct.Layout ← item
ct.RecordSet ← rs
ct.FormatOutput ← 1
ct.Execute ''
doc ← ct.GetCrossTabRecordSet ''
```
