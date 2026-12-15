# SetRange
 Set range break for rows or columns definition. Method can be ran twice and define both rows and columns for the same object.

### Syntax
`CrossTab.SetRange axisType rangeObject`
### Argument
axis - CharString

> Value must be Cols or Rows

rangeObject - Range

### Example

```
CS←CasSession.GetCurrentFile ''
CT←CrossTab.New ''
CT.RecordSet ← CS
CT.RowField←'RATE'
CT.ColField←'LTV'
CT.KeepZeroRows←1
CT.KeepZeroColumns←1
CT.NullDisplayValue←'N/A'

RNG ← Range.New ''
RNG.Field ← CS.GetField 'RATE'
RNG.LowerLimit ← 5
RNG.UpperLimit ← 10
RNG.Increment ← .5
CT.SetRange 'Rows' RNG

RNG2 ← Range.New ''
RNG2.Field ← CS.GetField 'LTV'
RNG2.LowerLimit ← 50
RNG2.UpperLimit ← 120
RNG2.Increment ← 10
CT.SetRange 'Cols' RNG2

CT.SetExpression CS.GetItem '\System Folders\Column Statistics\Sample #2'

RS←CT.Execute ''

RS.Show ''
```
