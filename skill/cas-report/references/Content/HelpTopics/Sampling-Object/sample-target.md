# Sample Target
You can randomly select records from CAS which total to a specified target. Select Sample Target as the sampling method and enter a number in the field "Target". You must also select a CAS field to use for totalling.

### Examples
If you enter $1,000,000 as the target, and CURBAL as the field, CAS will randomly select $1,000,000 worth of loans as indicated by the selection criteria:

`STATE in 'VA'`

Equivalent CAS expression:

`random 1000000 CURBAL (STATE in 'VA')`

If your selection criteria include a grouping field (e.g. STATE), CAS will select $1,000,000 worth of loans from each group (STATE).  
Equivalent CAS expression

`random 1000000 CURBAL STATE`
