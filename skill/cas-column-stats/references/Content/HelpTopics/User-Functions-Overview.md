
### User Functions
A function produces a result from one or more required inputs. Each input can be a constant or a field, which in turn may be character, numeric, or date. Some functions may require a specific type of input, e.g., a numeric field type that indicates the field holds numerical data. If a function requires a field as input, a constant may be substituted. The constant is then treated as if it were a field in which every item is the same. However, the reverse is not true. If the function requires a constant input, a field cannot be substituted.

*CAUTION: Do not use symbols for mathematical functions as the symbols in CAS are not used for the same purposes as the symbols in other spreadsheet applications. For example, the asterisk symbol (\*) in Excel is used to represent multiplication; however, this same symbol in CAS is used to represent power (as in, 'to the power of').*

A function may have one or more inputs to its right. It may also have one or more inputs to its left. Functions are sometimes indicated by a symbol, e.g., “+”, but most often by words written in lower case, e.g., “avg”.

#### Simple expressions
Expression|Example Result
--|--
2 plus 3|5
avg RATE|9.25
ljust ' ABC'|'ABC '

- In the first expression, the plus function is used to add the two numbers (in this case, two constants, 2 and 3) together.

- In the second expression, the avg function is used to instruct CAS to calculate the average of all the RATE field values in a CAS file.

- In the third expression, the ljust function is used to instruct CAS to left-justify the text between the single quotes.

Some functions take no input. For example, the function ‘number’ returns the values 1 to N, where 'N' is the number of records. CAS functions are broadly categorized into two groups: "Record-by-Record" functions and "Summary" functions.

***NOTE: All expressions in CAS are processed (evaluated) from right to left unless part of the expression is encased in parentheses. Parentheses indicate that you want that portion of the expression to be processed (evaluated) first, or before the rest of the expression is calculated.***

### Summary Functions
A summary function typically produces a single result value from a field. The result value is used to summarize the data in the field in some way.

#### Simple Summary function expressions
`total CRUBAL`

Record|CURBAL
--|--
1|382540	 
2|23152 
3|928000	 
Result|1333692

`avg RATE`

Record|RATE
--|--
1|6.875	 
2|7.375	 
3|4.875	 
Result|6.375

`count LOANID`

Record|LOANID
--|--
1|00101280	 
2|02005738	 
3|00045927	 
Result|3

- The first example instructs CAS to take all data values in the CURBAL field and add them to create a single sum (total) to use as the result.

- The second example instructs CAS to take all data values in the RATE field, average them, and provide that average as the result.

- The third example instructs CAS to look at the LOANID field and count the number of LOANID data values found in the file and then use that number as the result.

More complex summary functions may require constant inputs as well as more than one input field.

#### Complex Summary function expressions

`ptile CURBAL 25`

CURBAL 0.00 through 697,568.85
>Result = 42110.06

`wa RATE CURBAL`

RATE|CURBAL
--|--
0.0|0.00	 
through|through	 
8.875|697,568.85
Result|	7.473677

- The first example instructs CAS to look at all the data values in the CURBAL field and find the 25th percentile of all current balances and use that percentile value as the result. In our CAS file we have 2662 records with CURBALs ranging from 0.00 to 697,568.85. The data values in the CURBAL field across all 2662 records were used by CAS to determine this result.

- The second example instructs CAS to sum up the data values in the CURBAL field and then, using that total, take an average from all the RATE field data values and weight it by the sum of the CURBAL field. As in the first example, all 2662 records were included in the calculation and the weighted average was based on

### Record-by-Record Functions
A record-by-record function assigns a new value for each record in a table. The result can be used to create a new field. If any input to a record-by-record function is a constant, it is treated as if every value for that field is the same for every record.

#### Simple Record-by-Record function expressions
`RATE plus MARGIN`

Record|RATE|MARGIN|Result
--|--|--|--
1|6.875|3.000|9.875
2|7.500|1.750|9.250
3|6.750|2.950|9.825

`360 minus AGE`

Record|AGE|Result
--|--|--
1|28|332
2|23|337
3|9|351

- The first example instructs CAS to take the data value in the RATE field and add the data value from the MARGIN field to it. This is done for each record and a result is provided for each.

- The second example instructs CAS to take the AGE field data value (the current age of a loan) and subtract it from 360. This is done for each record and a result is provided for each record.

More complex record-by-record function expressions can be created by combining functions.

#### Complex Record-by-Record function expression

`(FLOOR max RATE) plus MARGIN`

Record|FLOOR|RATE|MARGIN|Result
--|--|--|--|--
1|0.000|8.500|2.750|11.250
2|4.500|8.250|2.000|10.250
3|4.500|6.750|2.000|8.750

In the above example, note how part of the expression is encased between parentheses. This indicates that we want that part of the expression to be processed first. This example instructs CAS to determine which of the data values in the FLOOR and RATE fields is the highest (max) for a record and then use that highest value to add (plus) the data value from the MARGIN field to produce a result for the record. The same steps are repeated for every record in the file to provide a result for each record.
