# SetSelItems

Sets the selected rows. The argument is a Field object that corresponds to the RecordSet property.

For example, to pre-select rows in a record set where balances are over 500000:

P.RecordSet ← Loans
	F ← Loans.Execute 'CURBAL gt 500000'
