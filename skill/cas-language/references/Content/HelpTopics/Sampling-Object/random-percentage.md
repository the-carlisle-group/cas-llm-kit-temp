# Random Percentage
You can randomly select a percentage of records from CAS. Select Random Sample as the sampling method and  enter a number in the field "Percent". You may optionally select a CAS field as a weighting factor.

### Examples
If you enter 10 as the percentage, CAS will randomly select 10 percent of the records in CAS as indicated by the selection criteria:

`STATE in 'VA'`

Equivalent CAS expression

`randpct 10 (STATE in 'VA')`

If you optionally select the field CURBAL, CAS will select 10% worth of the loans.
Equivalent CAS expression:

`randpct 10 CURBAL (STATE in 'VA')`

If your selection criteria include a grouping field  (e.g. STATE), CAS will select 10 percent worth of loans from each group (STATE). This is known as stratified sampling.
Equivalent CAS expression:

`randpct 10 CURBAL STATE`
