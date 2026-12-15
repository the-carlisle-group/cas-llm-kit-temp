# CAS Cheat Sheet

### Launch the CAS Expression Builder with the F3 key anywhere that calls for an Expression or Selection Statement.

#### CAS Expressions often consist of a lowercase function and UPPERCASE FIELDNAME.

#### 3 CAS Expression Types with Examples:

- <u>Selection Statements (Boolean)</u> – These are logical statements that are either True (1) or False (0), and are used in Selection Criteria, Partitions, and Edit Sets.

    `RATE gt 3.75`

- <u>Summary Expressions</u> – These summarize data into one result and are often used in reports as Column Stats and Summary Stats.

    `total UPB`

- <u>Record Level Expressions</u> – These create a result for every record in the file, often used in Calculation Sets to create new fields or overwrite existing ones.

    `.125 round RATE`

#### These expressions can often be combined. You can use Selection Statements within Summary Expressions to calculate a summary for a subset of data (the records where the Selection Statement is True):

`total UPB (RATE gt 3.75)`

#### You can also use Selection Statements within Record Level expressions, using an if statement.

`if (MARGIN gt 0)('ARM')('FRM')`

#### Selection Statements can be combined together with the operators and/or.

```
(IOTERM eq 0) or (IOFLAG in 'N')
(IOTERM eq 0) and (IOFLAG in 'Y')
```

### The most common and useful functions in the Expression Builder.

### Summary Functions

Used in column and summary stats

Function|Description|Example
--|--|--
count|count|`count LOANID`
total|sum|`total UPB`
wa|wtd avg|`wa RATE UPB`
nzwa|non zero wtd avg|`nzwa RATE UPB`
avg|average|`avg UPB`
high|highest|`high RATE`
low|lowest|`low RATE`
pct/percentacross|pct across|`pct UPB (LTV gt 80)`
top|top values|`1 top 3 STATE UPB`

### Group Functions

Used in column stats

Function|Description|Example
--|--|--
percent/percentdown|percent down in column stats|`percent BALANCE`
percentbycount|percent down based on count|`percentbycount LOANID`
percentbybalance|percent down based on balance|`percentbybalance BALANCE`
cumulative|running total down|`cumulative BALANCE`

### Relational Functions

Used in selection statements

Function|Description|Example
--|--|--
eq|equals|`RATE eq 5`
in|in a list|`PROPTYPE in 'CONDO'`
gt|greater than|`RATE gt 5.5`
lt|less than|`RATE lt 10`
le|less than or equal|`RATE le 10`
ge|greater than or equal|`RATE ge 5`
firstoccur|flags first occurrence of each value in field|`firstoccur LOANID`
between|flag number between bounds|`RATE between 2 5`
rcc/rco/roc/roo|range closed/open|`RATE rcc 2 5` same as `(RATE ge 2) and (RATE le 5)`

### Arithmetic Functions

Often used in record level expressions
Function|Description|Example
--|--|--
plus/minus/times/div|+ - x /|`RATE plus MARGIN`
ceiling/roundup|round up| `.5 ceiling RATE`
floor/rounddown|round down|`floor RATE`
round|round to the nearest|`round MARGIN`
power/*|power|`3 power 2`
min|lesser of two numbers|`PROPVAL min APPRAISAL`
max|greater of two numbers|`FICO1 max FICO2`

### Text Functions

Used on text fields
Function|Description|Example
--|--|--
takeright|take n from the right|`3 takeright PAYHIST`
blank|flags an all blank value|`blank BORROWERNAME`
sumchars|count up certain values in a string|`PAYHIST sumchars '3'`
fstrip|return everything up to first occurrence of a specified character|`',' fstrip TEXT`
remchar|remove specified characters|`'X' remchar PAYHIST`
uppercase|make uppercase|`uppercase BORROWER`
word|get the nth word|`word TEXT ' ' 5`
ss|search string for occurrence of text|`NAME ss 'CORP'`
length|returns the length of a string|`length PAYHIST`
cat|& - combine strings together|`TERM cat ' months'`

#### Date Functions

Used on Date fields
Function|Description|Example
--|--|--
mdiff|months difference, excluding days|`MTDATE mdiff FPDATE`
mplus|add months to a date|`PTDATE mplus REMTERM`
eom|end of month|`eom NOTEDATE`
ddrop|first of month|`ddrop NOTEDATE`
today|today’s date|`MATURITYDATE lt today`
dtoq|converts date to quarterly value|`dtoq ORIGDATE`

#### Financial Functions

Function|Description|Example
--|--|--
isjumbo|flags conforming vs Jumbo|`isjumbo ORIGBAL ZIP UNITS`
isfha|flags FHA eligible|`isfha BALANCE ZIP UNITS`
pmt|calculate monthly payment|`pmt RATE TERM ORIGBAL`
rollbal|rolls balance forward to given date|`rollbal UPB RATE PMT PTDATE ROLLTODATE`
fv|calculate future value|`fv RATE TERM PMT ORIGBAL`
payhist|several functions analyze payment histories for computing delinquency|`payhisttimes30 PAYHIST`

#### Miscellaneous Functions
Function|Description|Example
--|--|--
calctable|takes a calculation table name as an input and executes conditional calculations to bypass nested if statements|`calctable 'ProductNames'`
default|creates a new field with a default constant value ONLY IF there is not already a field within a comma separated list of options|`default 'RATE,APR,RATECURR,INT_RATE' 0`
dupes|flag duplicates|`dupes LOANID`
rectotal|sums up the values of all records belonging to a group|`rectotal SQ_FT PROP_ID` `rectotal UPB LOANID`
rec|works with any summary function to summarize data by group|`(PORT_ID rec uniquevals) PROPTYPE`
statetoname|converts state abbr to full name|`statetoname STATE`
validzip|tests whether the zip code is valid for the state|`validzip ZIP STATE`
ziplookup|returns census and geo data based on zip code|`ziplookup ZIP 'COUNTY'`

#### Sequential Functions
Function|Description|Example
--|--|--
next|returns the next value for a record based on key and date|`next UPB REPORTDATE LOANID`
previous|returns the previous value for a record based on key and date|`previous DELQ_STATUS REPORTDATE LOANID`
rank|numerically ranks a number column from high to low or low to high|`rank FICO`
sequence|numerically orders items within a group|`sequence PROPERTYKEY`
