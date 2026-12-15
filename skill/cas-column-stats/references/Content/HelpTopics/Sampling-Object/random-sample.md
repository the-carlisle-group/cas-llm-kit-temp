# Random Sampling
You can select a specified number of records at random from CAS. Select Random Sample as the sampling method and  enter a number in the field "Recommended Sample Size".   

### Example

If you enter 10 as the recommended sample size, CAS will sample 10 records from CAS as indicated by the selection criteria:

`STATE in 'VA'`

Equivalent CAS expression:  

`random 10 (STATE in 'VA')`

If your selection criteria include a grouping field (e.g. `STATE`), CAS will select 10 records from each group (STATE).  If there are fewer than 10 loans in a particular state, CAS will select all the loans from that state.

Equivalent CAS expression:

`random 10 STATE`
