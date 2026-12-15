

# Working with 'rec' functions in CAS

**CAS is often used to analyze data where multiple records belong to the same group. This can be time-series data, where loan numbers repeat for different reporting dates, Commercial loans secured by multiple properties, or participation loans where there are multiple borrowers.**

**The following user functions are helpful when trying to calculate the min/max/avg/sum of all records that belong to the same group:**
- **recmin** - Get the lowest value within a group
- **recmax** - Get the higest value within a group
- **rectotal** - Get the sum of all values within a group
- **recavg** - Get the average of values within a group


Explanation |  | get the lowest VALUE per LOANID | get the highest VALUE per LOANID | Get the total VALUE per LOANID | get the average value per LOANID
---|---|---|---|---|---
 CAS Expression: |  | recmin VALUE LOANID | recmax VALUE LOANID | rectotal VALUE LOANID | recavg VALUE LOANID
LOANID | VALUE | MINVAL | MAXVAL | TOTVAL | AVGVAL
 | | | | |
 1 | 50 | 50 | 150 | 300 | 100
 1 | 100 | 50 | 150 | 300 | 100
 1 | 150 | 50 | 150 | 300 | 100
 2 | 200 | 200 | 400 | 900 | 325
 2 | 300 | 200 | 400 | 900 | 325
 2 | 400 | 200 | 400 | 900 | 325
 3 | 400 | 20 | 400 | 470 | 156.66
 3 | 20 | 20 | 400 | 470 | 156.66
 3 | 50 | 20 | 400 | 470 | 156.66
 4 | 50 | 20 | 50 | 130 | 32.5
 4 | 20 | 10 | 50 | 130 | 32.5
 4 | 50 | 10 | 50 | 130 | 32.5
 4 | 10 | 10 | 50 | 130 | 32.5

**Sometimes it is useful to find the starting balance and ending balance in time series data. With the recmin and recmax functions, you can find the startdate and enddate. Then you can flag the starting record and ending record for each loan with the boolean value of 1, and multiply the balance by that value.**


 Explanation |  |  | Get the Earliest DATE per LOANID | Get the latest DATE per LOANID | Calculate Months Difference between DATE and STARTDATE | Find the record per LOANID where Time series begins | Find the record per LOANID where time series ends | Compute the starting balance for the loan and insert on every row for that loan | Compute the ending balance for the loan and insert on every row for that loan
---|---|---|---|---|---|---|---|---|---
 CAS Expression |  |  | recmin DATE LOANID | recmax DATE LOANID | DATE mdiff STARTDATE | DATE eq STARTDATE | DATE eq ENDDATE | recmax (BALANCE times STARTRECORD) LOANID | recmax (BALANCE times ENDRECORD) LOANID
 LOANID | DATE | BALANCE | STARTDATE | ENDDATE | PERIOD | STARTRECORD | ENDRECORD | STARTBAL | ENDBAL
  | | | | | | | | |
 1 | 1/1/2025 | 1,000 | 1/1/2025 | 5/1/2025 | 0 | 1 | 0 | 1,000 | 600
 1 | 2/1/2025 | 900 | 1/1/2025 | 5/1/2025 | 1 | 0 | 0 | 1,000 | 600
 1 | 3/1/2025 | 800 | 1/1/2025 | 5/1/2025 | 2 | 0 | 0 | 1,000 | 600
 1 | 5/1/2025 | 600 | 1/1/2025 | 5/1/2025 | 4 | 0 | 1 | 1,000 | 600
 1 | 4/1/2025 | 700 | 1/1/2025 | 5/1/2025 | 3 | 0 | 0 | 1,000 | 600
 2 | 3/1/2024 | 12,000 | 3/1/2024 | 7/1/2024 | 0 | 1 | 0 | 12,000 | 10,000
 2 | 4/1/2024 | 11,000 | 3/1/2024 | 7/1/2024 | 1 | 0 | 0 | 12,000 | 10,000
 2 | 5/1/2024 | 10,500 | 3/1/2024 | 7/1/2024 | 2 | 0 | 0 | 12,000 | 10,000
 2 | 6/1/2024 | 10,200 | 3/1/2024 | 7/1/2024 | 3 | 0 | 0 | 12,000 | 10,000
 2 | 7/1/2024 | 10,000 | 3/1/2024 | 7/1/2024 | 4 | 0 | 1 | 12,000 | 10,000
 3 | 5/1/2025 | 100 | 5/1/2025 | 7/1/2025 | 0 | 1 | 0 | 100 | 25
 3 | 6/1/2025 | 50 | 5/1/2025 | 7/1/2025 | 1 | 0 | 0 | 100 | 25
 3 | 7/1/2025 | 25 | 5/1/2025 | 7/1/2025 | 2 | 0 | 1 | 100 | 25


**With Time-Series Data, it can be helpful to find the previous or next value in time so that you can add or subtract from the current period. Two CAS functions for this are:**

- **previous** - get the previous value based on date and groupid. First record returns 0.
- **next** - get the next value based on date and groupid. Last record returns 0.

 Explanation |  |  | Get the previous balance by date for each LOANID | Get the next balance by date for each LOANID | Subtract the balance from the previous balance
---|---|---|---|---|---
 CAS Expression |  |  | previous BALANCE DATE LOANID | next BALANCE DATE LOANID | PREVBAL minus BALANCE
 LOANID | DATE | BALANCE | PREVBAL | NEXTBAL | PRINPAID
  | | | | |
 1 | 1/1/2025 | 12,550 | 0 | 12,201 | -12,550
 1 | 2/1/2025 | 12,201 | 12,550 | 11,890 | 349
 1 | 3/1/2025 | 11,890 | 12,201 | 11,523 | 311
 1 | 5/1/2025 | 11,706 | 11,523 | 0 | -183
 1 | 4/1/2025 | 11,523 | 11,890 | 11,706 | 367
 2 | 3/1/2024 | 27,850 | 0 | 25,230 | -27,850
 2 | 4/1/2024 | 25,230 | 27,850 | 24,610 | 2,620
 2 | 5/1/2024 | 24,610 | 25,230 | 23,990 | 620
 2 | 6/1/2024 | 23,990 | 24,610 | 23,370 | 620
 2 | 7/1/2024 | 23,370 | 23,990 | 0 | 620
 3 | 5/1/2025 | 17,799 | 0 | 18,205 | -17,799
 3 | 6/1/2025 | 18,205 | 17,799 | 16,984 | -406
 3 | 7/1/2025 | 16,984 | 18,205 | 0 | 1,221

**For Commercial loans, data often combines loan-level records with property-level records that belong to a loan. For these records, it can be helpful to have a LOANFLAG and a PROPFLAG, each boolean values (1 or 0). This helps to distinguish if a record is for a loan, a property, or both (loans with just one property). Balance is usually only provided for a loan, and Appraisal/Property values are only provided for properties. Sometimes you need to sum up the PROPERTY values and assign to the LOAN level, or allocate a LOAN balance proportionally to the PROPERTY level. By using the rectotal function and simple arithmetic, Property values can be summed, parts can be divided by the total, and the Balance multiplied by a ratio to be redistributed to the property level. Multiplying a value by LOANFLAG or PROPFLAG (1's and 0's) can return the entire value or zero out a value for that record, as desired.**


 Explanation |  |  |  | Flags Loan Level Records | Flags Property Level Records | Calculates the total Balance for all records of the loan | Calculates the total Property Value for all records for the Loan | Calculates each rows proportion of PROPVAL to the total PROPVAL for that loan | Allocates Loan Level Balances to Property level records | Assigns total Property Value to the Loan Level Record
---|---|---|---|---|---|---|---|---|---|---
 CAS Expression |  |  |  | BALANCE gt 0 | PROPERTYID ne 0 | rectotal BALANCE LOANID | rectotal PROPVAL LOANID | PROVAL div TOTPROPVAL | TOTBAL times PROPVALRATIO | TOTPROPVAL times LOANFLAG
 LOANID | PROPERTYID | BALANCE | PROPVAL | LOANFLAG | PROPFLAG | TOTBAL | TOTPROPVAL | PROPVALRATIO | PROPORTIONALBALANCE | PROPVALFORLOAN
  | | | | | | | | | |
 1 | 0 | 1,030,000 |  | 1 | 0 | 1,030,000 | 1,266,000 | 0.00 | 0 | 1266000
 1 | 1 | 0 | 500,000 | 0 | 1 | 1,030,000 | 1,266,000 | 0.39 | 406,793 | 0
 1 | 2 | 0 | 362,000 | 0 | 1 | 1,030,000 | 1,266,000 | 0.29 | 294,518 | 0
 1 | 3 | 0 | 224,000 | 0 | 1 | 1,030,000 | 1,266,000 | 0.18 | 182,243 | 0
 1 | 4 | 0 | 180,000 | 0 | 1 | 1,030,000 | 1,266,000 | 0.14 | 146,445 | 0
 2 | 0 | 7,100,000 |  | 1 | 0 | 7,100,000 | 7,669,000 | 0.00 | 0 | 7669000
 2 | 1 | 0 | 3,000,000 | 0 | 1 | 7,100,000 | 7,669,000 | 0.39 | 2,777,416 | 0
 2 | 2 | 0 | 2,350,000 | 0 | 1 | 7,100,000 | 7,669,000 | 0.31 | 2,175,642 | 0
 2 | 3 | 0 | 1,850,000 | 0 | 1 | 7,100,000 | 7,669,000 | 0.24 | 1,712,740 | 0
 2 | 4 | 0 | 469,000 | 0 | 1 | 7,100,000 | 7,669,000 | 0.06 | 434,203 | 0
 3 | 0 | 950,000 |  | 1 | 0 | 950,000 | 1,182,000 | 0.00 | 0 | 1182000
 3 | 1 | 0 | 450,000 | 0 | 1 | 950,000 | 1,182,000 | 0.38 | 361,675 | 0
 3 | 2 | 0 | 732,000 | 0 | 1 | 950,000 | 1,182,000 | 0.62 | 588,325 | 0
 4 | 1 | 275,000 | 364,000 | 1 | 1 | 275,000 | 364,000 | 1.00 | 275,000 | 364000

**For cases where there isn't a specific function to apply a group value to the record, you can use the rec function. The 'rec' function can apply any CAS summary function to each record in the group. In the case below, where loan-level records contain the word 'Various' for the STATE field, rec can be combined with uniquevals to create a comma separated list of all unique states contained within that loan.**



 Explanation |  |  | For Records with STATE in Various, find related records based on LOANID and create a comma separated list of STATE
---|---|---|---
 CAS Expression |  |  | if (STATE in 'Various')((LOANID rec uniquevals) STATE (not STATE in 'Various'))(STATE)
 LOANID | PROPERTYID | STATE | STATE2
 | | |
 1 | 0 | Various | PA,NY,TX,OH
 1 | 1 | PA | PA
 1 | 2 | NY | NY
 1 | 3 | TX | TX
 1 | 4 | OH | OH
 2 | 0 | Various | VT,NH,ME
 2 | 1 | VT | VT
 2 | 2 | NH | NH
 2 | 3 | VT | VT
 2 | 4 | ME | ME
 3 | 0 | Various | NY,CT
 3 | 1 | NY | NY
 3 | 2 | CT | CT
 4 | 1 | MD | MD
