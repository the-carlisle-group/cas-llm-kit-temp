# RunCalcSet

<p style="color:#FF0000;font-weight: bold;">This method has been deprecated. Please use RunCalcs.</p>

The argument to RunCalcSet may either be the name of a CAS Calculation set that resides in the RecordSet, or a Calculation Set item retrieved using the RecordSet.GetItem method.

For example, to run the Calculation Set 'My Calcs' from the RecordSet Loans on the records in Loans:

Loans.RunCalcSet 'My Calcs'
And to run the Calculation Set 'My Calcs' on from the RecordSet Loans on the records in NewLoans:

C ← Loans.GetItem '\My Calcs'
NewLoans.RunCalcSet C
.
