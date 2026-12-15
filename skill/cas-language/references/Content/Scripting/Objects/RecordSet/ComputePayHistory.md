# ComputePayHistory
Computes a character-based payment history column from a paydown table containing multiple rows per loan number.

The argument is composed of 5 items:

- Loan Number The key or ID column.
- Delinquency The months delinquent, a numeric column containing 0-9.
- Position The corresponding position of the months delinquent column.
- Status 1 char status code (i.e., bankruptcy or foreclosure.) May be ''.
- [Result Width] Desired width of result. Zero indicates maximum implied by data.
