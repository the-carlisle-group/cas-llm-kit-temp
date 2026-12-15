
# MultilevelPooling
Generate a multilevel pooling table from a RecordSet.

The RecordSet property specifies the RecordSet to operate on. The GrandTotal specifies whether to include the grand total row to the table. The CodeDescriptions property indicates field code values or defined descriptions will appear in the result pooling table. The default value is set to 1.

The AddFieldBreak method takes up to 3 inputs:  Field name, range object (optional) and subtotal (optional).

Sets column statistics. The argument may either be a path of a predefined Column Statistics item in the System Folders or a ColStat object.
The Execute method returns a RecordSet object, which can be embedded in a report, exported to excel or saved as a CAS file.
### Example

```
M.AddFieldBreak 'PROPTYPE' 1 
M.AddFieldBreak 'Rate' R                 ⍝ R is a Range object.
M.AddFieldBreak 'OWNOCC' 
CS ← RS.GetItem '\System Folders\Column Statistics\Sample #2'
M.SetColStats CS
```

The Layout property specifies an existing Multilevel Pooling item.

### Example

```
M.Layout ← Loans.GetItem '\Reports\MLP'
```

The RunRTFTable method returns a pooling table in form of RTFTable object. By default, the RunRTFDocument method returns an RTFDocument containing a multilevel pooling table.

### Example

```
M.AddFieldBreak 'PROPTYPE' 1 
M.AddFieldBreak 'Rate' R ⍝ R is a Range object.
M.AddFieldBreak 'OWNOCC' 
CS ← RS.GetItem '\System Folders\Column Statistics\Sample #2'
M.SetColStats CS
RR ← M.Execute ''
```
