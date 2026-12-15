# Create a Unique ID for Repeating Values

CAS Script to create a unique ID field for repeating values.

## Script

```apl
RS←CasSession.GetCurrentFile''
RS.Key←'STATE'
RS2←RS.Unique''
RS2.Key←'STATE'
F←RS2.Execute'number'
F.Name←'STATEUNIQUEID'
RS2.AddField F
RS2.SelectInPlace'' 'STATE,STATEUNIQUEID'
RS.JoinInPlace RS2
RS.SetCurrentFile''
CasSession.MessageBox'Done'
```

This script creates a unique sequential ID for each unique value in the STATE field.
