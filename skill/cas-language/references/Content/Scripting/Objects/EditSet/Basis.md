# Basis
The Basis property may be set to 'Relative' or 'Absolute'. The default value is 'Relative'.

In general, evaluating edits on a 'Relative' basis will throw out failed records as each edit is applied, so the set of records being analyzed or reported on may become smaller with each edit. When evaluating records on an 'Absolute' basis the entire record set is analyzed for each edit, and therefore double (or triple, etc.) counting may occur.

### Syntax
`EditSet.Basis ← option`

### Argument
option - CharString

Value|Description
--|--
Relative|Throw out failed records as each edit is applied. Default.
Absolute|Entire RecordSet is analyzed for each edit, and therefore double (or triple, etc.) counting may occur.

### Result
N/A

### Example

```
current_rs←CasSession.GetCurrentFile ''
edit←EditSet.New ''
edit.EditSet←current_rs.GetItem '\CAS Items\Edit Set\Underwriting Tests to Excel'
edit.RecordSet←current_rs
edit.Basis ← 'Relative'
edit.Execute ''
```
