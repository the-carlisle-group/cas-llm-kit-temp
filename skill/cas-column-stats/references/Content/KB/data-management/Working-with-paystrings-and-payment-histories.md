
# Working with paystrings and payment histories
CAS has a number of functions specifically built to help you quickly analyze paystrings or payment history. A paystring may look like this 001012001233, and is often 12 to 24 characters long, each character representing the delinquency status for a particular month. The left most character is the oldest month and the right most character is the most recent month. When analyzing a paystring in CAS, your string should be imported as a text field to retain leading zeroes.

These functions in CAS start with the word payhist:

**payhistclean** forces a payhistory to be valid, assuming a worst case scenario.

Expression: `payhistclean '000012500000'`

Result: ***001234500000***

**payhistpaymentmade** creates a string of 0's and 1's indicating if a payment was made in that period or not (1 = payment made)

Expression: `payhistpaymentmade '001111230000'`

Result: ***110111001111***

**payhistpaymentsmade** creates a string indicating the number of payments that were made in each period

Expression: `payhistpaymentsmade '001111230000'`

Result: ***110111004111***

**payhistvalidate** indicates whether the payment history string is valid, reading from left to right. Digits should never increase by more than 1. The result is a boolean value.

Expression: `payhistvalidate '000012500000'`

Result: ***0***

**payhisttimes30/60/90** returns the number of times 30/60/90 or more days delinquent in the last N months.

Expression: `payhisttimes30 '000012200000'`

Result: ***3***

Here are some other expressions that can help with Payment histories:

To determine if a loan is in Foreclosure status (if the character F is part of the string):

`PAYHIST element 'F'`

To see the number of only 30 days late (not greater):

`PAYHIST sumchars '1'`

To see how many months are in the paystring:

`length PAYHIST`

To count the number of times rolling 60 days late (where 3 straight months of 60 days late is 1 rolling occurrence)

`mapcount PAYHIST 2`

Other functions commonly used with paystrings are **rotate** to flip the string around, **replacechar** or **replacestring** to convert the string from one format to another, and **substr** to return a substring from a set string of months.
