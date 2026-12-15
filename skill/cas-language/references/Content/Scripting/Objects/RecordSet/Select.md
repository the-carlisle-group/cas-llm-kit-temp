# Select
Get a copy of the RecordSet containing a subset of data.

In the case of a RecordSet, the new object is also a RecordSet with fewer rows and/or columns as the original.

See [RecordSet.Select Enhancement](#Content/KB/enhancements/RecordSetSelect-method-extended-to-accept-multiple-selection-statements) for more details.

### Syntax
`RecordSet.Select selection fields`

### Arguments
selection - CharString | StringList | RecordSet

  >CharString  - Single selection statement
  
  >StringList  - Multiple selection statements
  
  >RecordSet   - Table of selection statements. Statements must be in a field called "EXP". Optional Boolean "ON" column defines statements to include and omit. See notes.
  

fields - StringList | CharString

  >CharString  - Comma-separated CharString list of fields 
  
  >StringList  - StringList collection of fields

### Result
RecordSet

### Example

```
cs←CasSession.GetCurrentFile '' 
item←cs.GetItem '\CAS Items\Table Report\Wide Sample' 
sc←CasItems.GetLocalSelectionCriteriaSelect item 
rs2←cs.Select '' '' 
rs2←cs.Select(CharString.New '')'' 
rs2←cs.Select(CharString.New 'STATE in "PA,VA"')'' 
rs2←cs.Select sc'' 
rs2←cs.Select 'first 1000' '' 
rs2←cs.Select(StringList.New '')'' 
sl←StringList.New '' 
sl.Add CharString.New 'first 100' 
sl.Add CharString.New 'PROPTYPE eq "A"' 
rs2←cs.Select sl'' 
```
