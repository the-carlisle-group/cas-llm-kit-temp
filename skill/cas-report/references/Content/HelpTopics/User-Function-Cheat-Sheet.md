
# User Function Cheat Sheet

Launch the CAS Expression Builder with the F3 key anywhere that calls for an Expression or Selection Statement.

The file must contain data to use the Expression Builder.

CAS Expressions consist of lowercase function names and UPPERCASE FIELDNAMEs.

Do not use arithmetic symbols; use equivalent functions instead.

## Expression Types

**CAS has 3 types of expressions:**

- **Selection Statements (Boolean):** Logical statements that are either True (1) or False (0), used in Selection Criteria, Partitions, and Edit Sets.
  - Example: `RATE gt 3.75`
- **Summary Expressions:** Summarize data into a single result, often used in reports as Column Stats and Summary Stats.
  - Example: `total UPB`
- **Record Level Expressions:** Create a result for every record in the file, often used in Calculation Sets to create new fields or overwrite existing ones.
  - Example: `.125 round RATE`

### Combining Expressions

- Use Selection Statements within Summary Expressions to calculate a summary for a subset of data:
  `total UPB (RATE gt 3.75)`
- Use Selection Statements within Record Level expressions, using an if statement:
  `if (MARGIN gt 0)('ARM')('FRM')`
- Combine Selection Statements with `and`/`or`:
  `(IOTERM eq 0) or (IOFLAG in 'N')`

---

## Most Common and Useful Functions

### Summary Functions

Used in column and summary stats

Function|Description|Example
--|--|--
[count](#Content/UserFunctions/count)|count records|`count LOANID`
[total](#Content/UserFunctions/total)|sum|`total UPB`
[wa](#Content/UserFunctions/wa)|weighted average|`wa RATE UPB`
[nzwa](#Content/UserFunctions/nzwa)|non-zero weighted average|`nzwa RATE UPB`
[avg](#Content/UserFunctions/avg)|average|`avg UPB`
[high](#Content/UserFunctions/high)|highest value|`high RATE`
[low](#Content/UserFunctions/low)|lowest value|`low RATE`
[pct](#Content/UserFunctions/pct)/[percentacross](#Content/UserFunctions/percentacross)|percent across|`pct UPB (LTV gt 80)`
[top](#Content/UserFunctions/top)|top values|`1 top 3 STATE UPB`

### Group Functions

Used in column stats

Function|Description|Example
--|--|--
[percent](#Content/UserFunctions/percent)/[percentdown](#Content/UserFunctions/percentdown)|percent down in column stats|`percent BALANCE`
[percentbycount](#Content/UserFunctions/percentbycount)|percent down based on count|`percentbycount LOANID`
[percentbybalance](#Content/UserFunctions/percentbybalance)|percent down based on balance|`percentbybalance BALANCE`
[cumulative](#Content/UserFunctions/cumulative)|running total down|`cumulative BALANCE`

### Relational Functions

Used in selection statements

Function|Description|Example
--|--|--
[eq](#Content/UserFunctions/eq)|equals|`RATE eq 5`
[in](#Content/UserFunctions/in)|in a list|`PROPTYPE in 'CONDO'`
[gt](#Content/UserFunctions/gt)|greater than|`RATE gt 5.5`
[lt](#Content/UserFunctions/lt)|less than|`RATE lt 10`
[le](#Content/UserFunctions/le)|less than or equal|`RATE le 10`
[ge](#Content/UserFunctions/ge)|greater than or equal|`RATE ge 5`
[firstoccur](#Content/UserFunctions/firstoccur)|flags first occurrence of each value in field|`firstoccur LOANID`
[between](#Content/UserFunctions/between)|flag number between bounds|`RATE between 2 5`
[rcc](#Content/UserFunctions/rcc)/[rco](#Content/UserFunctions/rco)/[roc](#Content/UserFunctions/roc)/[roo](#Content/UserFunctions/roo)|range closed/open|`RATE rcc 2 5` same as `(RATE ge 2) and (RATE le 5)`

### Arithmetic Functions

Often used in record level expressions

Function|Description|Example
--|--|--
[plus](#Content/UserFunctions/plus)/[minus](#Content/UserFunctions/minus)/[times](#Content/UserFunctions/times)/[div](#Content/UserFunctions/div)|+ - x /|`RATE plus MARGIN`
[ceiling](#Content/UserFunctions/ceiling)/[roundup](#Content/UserFunctions/roundup)|round up|`.5 ceiling RATE`
[floor](#Content/UserFunctions/floor)/[rounddown](#Content/UserFunctions/rounddown)|round down|`floor RATE`
[round](#Content/UserFunctions/round)|round to the nearest|`round MARGIN`
[power](#Content/UserFunctions/power)/*|power|`3 power 2`
[min](#Content/UserFunctions/min)|lesser of two numbers|`PROPVAL min APPRAISAL`
[max](#Content/UserFunctions/max)|greater of two numbers|`FICO1 max FICO2`

### Text Functions

Used on text fields

Function|Description|Example
--|--|--
[takeright](#Content/UserFunctions/takeright)|take n from the right|`3 takeright PAYHIST`
[blank](#Content/UserFunctions/blank)|flags an all blank value|`blank BORROWERNAME`
[sumchars](#Content/UserFunctions/sumchars)|count up certain values in a string|`PAYHIST sumchars '3'`
[fstrip](#Content/UserFunctions/fstrip)|return everything up to first occurrence of a specified character|`',' fstrip TEXT`
[remchar](#Content/UserFunctions/remchar)|remove specified characters|`'X' remchar PAYHIST`
[uppercase](#Content/UserFunctions/uppercase)|make uppercase|`uppercase BORROWER`
[word](#Content/UserFunctions/word)|get the nth word|`word TEXT ' ' 5`
[ss](#Content/UserFunctions/ss)|search string for occurrence of text|`NAME ss 'CORP'`
[length](#Content/UserFunctions/length)|returns the length of a string|`length PAYHIST`
[cat](#Content/UserFunctions/cat)|& - combine strings together|`TERM cat ' months'`

### Date Functions

Used on date fields

Function|Description|Example
--|--|--
[mdiff](#Content/UserFunctions/mdiff)|months difference, excluding days|`MTDATE mdiff FPDATE`
[mplus](#Content/UserFunctions/mplus)|add months to a date|`PTDATE mplus REMTERM`
[eom](#Content/UserFunctions/eom)|end of month|`eom NOTEDATE`
[ddrop](#Content/UserFunctions/ddrop)|first of month|`ddrop NOTEDATE`
[today](#Content/UserFunctions/today)|today's date|`MATURITYDATE lt today`
[dtoq](#Content/UserFunctions/dtoq)|converts date to quarterly value|`dtoq ORIGDATE`

### Financial Functions

Function|Description|Example
--|--|--
[isjumbo](#Content/UserFunctions/isjumbo)|flags conforming vs Jumbo|`isjumbo ORIGBAL ZIP UNITS`
[isfha](#Content/UserFunctions/isfha)|flags FHA eligible|`isfha BALANCE ZIP UNITS`
[pmt](#Content/UserFunctions/pmt)|calculate monthly payment|`pmt RATE TERM ORIGBAL`
[rollbal](#Content/UserFunctions/rollbal)|rolls balance forward to given date|`rollbal UPB RATE PMT PTDATE ROLLTODATE`
[fv](#Content/UserFunctions/fv)|calculate future value|`fv RATE TERM PMT ORIGBAL`
payhist*|several functions analyze payment histories for computing delinquency|`payhisttimes30 PAYHIST`

### Miscellaneous Functions

Function|Description|Example
--|--|--
[calctable](#Content/UserFunctions/calctable)|takes a calculation table name as an input and executes conditional calculations to bypass nested if statements|`calctable 'ProductNames'`
[default](#Content/UserFunctions/default)|creates a new field with a default constant value ONLY IF there is not already a field within a comma separated list of options|`default 'RATE,APR,RATECURR,INT_RATE' 0`
[dupes](#Content/UserFunctions/dupes)|flag duplicates|`dupes LOANID`
[occurrences](#Content/UserFunctions/occurrences)|number of times a particular value occurs in a field|`occurrences PROPTYPE`
[rectotal](#Content/UserFunctions/rectotal)|sums up the values of all records belonging to a group|`rectotal SQ_FT PROP_ID`
[rec](#Content/UserFunctions/rec)|works with any summary function to summarize data by group|`(PORT_ID rec uniquevals) PROPTYPE`
[statetoname](#Content/UserFunctions/statetoname)|converts state abbr to full name|`statetoname STATE`
[validzip](#Content/UserFunctions/validzip)|tests whether the zip code is valid for the state|`validzip ZIP STATE`
[ziplookup](#Content/UserFunctions/ziplookup)|returns census and geo data based on zip code|`ziplookup ZIP 'COUNTY'`

### Sequential Functions

Function|Description|Example
--|--|--
[next](#Content/UserFunctions/next)|returns the next value for a record based on key and date|`next UPB REPORTDATE LOANID`
[previous](#Content/UserFunctions/previous)|returns the previous value for a record based on key and date|`previous DELQ_STATUS REPORTDATE LOANID`
[rank](#Content/UserFunctions/rank)|numerically ranks a number column from high to low or low to high|`rank FICO`
[sequence](#Content/UserFunctions/sequence)|numerically orders items within a group|`sequence PROPERTYKEY`
