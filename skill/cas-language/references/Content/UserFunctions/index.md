# User Functions

Name|Type|Summary|Example|Keywords
--|--|--|--|--
[absval](#Content/UserFunctions/absval)|Arithmetic|Return the absolute (unsigned) value of a field.|`absval (-3)`|ABS, Absolute value
[accrint](#Content/UserFunctions/accrint)|Financial|Calculate accrued interest for a security that pays periodic interest.|`accrint 19980228 19980831 19980501 10 1000 2 0`|Interest
[across](#Content/UserFunctions/across)|Miscellaneous|Apply a summary function across rows.|`total across FIELD1 FIELD2 FIELD3`|row, each
[all](#Content/UserFunctions/all)|Relational|Return 1 for all records in the file.|`all`|every, each, entire, whole, complete
[allfalse](#Content/UserFunctions/allfalse)|Summary|Check if all values are 0 or false.|`allfalse blank LOANID`|Boolean, True, False
[alltrue](#Content/UserFunctions/alltrue)|Summary|Check if all values are 1 or true.|`alltrue blank LOANID`|Boolean, True, False
[and](#Content/UserFunctions/and)|Logical|The logical "and" returns the Boolean value 1 when both arguments are true and returns 0 otherwise.|`(LTV gt 80) and (PMICODE in ',00')`|boolean, logical, both, intersection
[any](#Content/UserFunctions/any)|Summary|Select any value from each category. Note: If all values are the same, this is equivalent to low, high, mode, etc.|`any PROPTYPE`|some, exists, at least one
[anyfalse](#Content/UserFunctions/anyfalse)|Summary|Check if any value is 0 or false.|`anyfalse blank LOANID`|Boolean, True, False
[anytrue](#Content/UserFunctions/anytrue)|Summary|Check if any value is 1 or true.|`anytrue blank LOANID`|Boolean, True, False
[avg](#Content/UserFunctions/avg)|Summary, Statistical|Average value of a field or expression (statistical mean).|`avg RATE`|AVERAGE, MEAN
[avglife](#Content/UserFunctions/avglife)|Financial|Calculate average life from a series of principal payments.|`avglife 150 90 100 200`|average, life, weighted, mortgage, prepayment
[badcodes](#Content/UserFunctions/badcodes)|Text|Flag 'bad' code values. Check if values in a field are invalid codes (as defined in the 'Field Codes' table).|`badcodes 'PROPTYPE'`|validate, check codes, valid codes, ok codes, codes
[bcomma](#Content/UserFunctions/bcomma)|Text|Extract the first part of a field up to the first comma.|`bcomma 'Smith, John'`|before, comma, extract, parse, split
[bdrop](#Content/UserFunctions/bdrop)|Text|If the last characters of a field match the text string, replace them with blanks.|`'999' bdrop '999234'`|before, drop, remove, strip, trim, suffix
[between](#Content/UserFunctions/between)|Relational|Select values within an interval, not including the bounds. Order of bounds makes no difference.|`RATE between 5 10`|include, roo, roc, rco, rcc
[blank](#Content/UserFunctions/blank)|Text|Determine if a field is all blank.|`blank ' '`|empty, whitespace, null
[bottom](#Content/UserFunctions/bottom)|Summary|Return statistics on the most frequently occurring records.|`1 bottom 3 STATE CURBAL`|frequency, least, rare, ranking
[bstrip](#Content/UserFunctions/bstrip)|Text|Extract the last part of a field after the last occurrence of a particular character. Useful for extracting the last name in a 'last name last' field.|`',' bstrip NAME`|lname, lnf
[calctable](#Content/UserFunctions/calctable)|Miscellaneous|Run a calculation table. Similar to a 'case' statement.|`calctable 'Calculate Dates'`|lookup, calculation, case, switch, choose
[cat](#Content/UserFunctions/cat)|Text|Concatenate two character fields or strings together.|`'CAT' cat 'FISH'`|CONCATENATE
[ceiling](#Content/UserFunctions/ceiling)|Arithmetic|Round up a number to the next highest integer or to the nearest multiple of some factor.|`ceiling RATE`|CEILING.MATH
[charfromcode](#Content/UserFunctions/charfromcode)|Text|Convert Unicode code points or UTF-8 byte sequences to character strings.|`charfromcode 8364`|unicode, utf-8, code point, character, hex, byte, decode, convert, chr, ucs
[codecheck](#Content/UserFunctions/codecheck)|Text|Check if values in a field are valid codes as defined in the 'Field Codes' table. Note that you must use quotes around the field name.|`codecheck 'PROPTYPE' PROPTYPE`|badcodes
[codemap](#Content/UserFunctions/codemap)|Text|Convert values to descriptions based on Field Code Descriptions in the 'Field Codes' table. Note that you must use quotes around the Field Code Key. This function will NOT map values if "Code Descriptions" are disabled under File Options|`codemap 'PROPTYPE' PROPTYPE`|badcodes, codecheck
[combine](#Content/UserFunctions/combine)|Text, Miscellaneous|The combine function concatenates one or more fields or strings together.|`combine 'CAT' 'FISH'`|CONCATENATE
[combinedate](#Content/UserFunctions/combinedate)|Date|Combine separate year, month, and day fields into a single date field.|`combinedate ORIGYY ORIGMM ORIGDD `|date, create, construct, combine, DATE
[confidence](#Content/UserFunctions/confidence)|Summary|Confidence interval for a population mean.|`confidence RATE (STATE in 'VA') `|interval, statistical, CONFIDENCE, margin
[constant](#Content/UserFunctions/constant)|Miscellaneous|Replicate value as a field.|`constant 123`|repeat, replicate, fill, same
[corp](#Content/UserFunctions/corp)|Text|Find "corporate sounding" names.|`corp 'The Carlisle Group, Inc.'`|corporate, business, company, firm, identify
[correl](#Content/UserFunctions/correl)|Summary, Statistical|Correlation coefficient between two fields (-1 <= r <= 1)|`FICO correl LTV`|correlation, relationship, statistical, CORREL, PEARSON
[count](#Content/UserFunctions/count)|Summary, Statistical|Count number of records.|`count LOANID`|records, rows, number, COUNT, COUNTA
[covar](#Content/UserFunctions/covar)|Summary, Statistical|Covariance between two fields (may be negative)|`FICO covar LTV`|covariance, statistical, relationship, COVAR
[cpr](#Content/UserFunctions/cpr)|Financial|Calculate average prepayment rate for a pool of loans.|`cpr ORIGBAL CURBAL RATE AGE TERM`|prepayment, rate, CPR, mortgage, constant
[cprgen](#Content/UserFunctions/cprgen)|Financial|Generate constant prepayment rate over a range.|`1 12 cprgen ORIGBAL FPDATE PAYOFFDATE RATE PANDI`|prepayment, rate, CPR, generate, mortgage
[crossvalue](#Content/UserFunctions/crossvalue)|Miscellaneous|Get value from another record.|`crossvalue CROSSEDNUM LOANID ORIGBAL`|lookup, cross, reference
[cumproduct](#Content/UserFunctions/cumproduct)|Sequential|Calculate cumulative product, ignoring leading zeros.|`cumproduct .9 .8 .5`|cumulative, product, multiply, running, sequential
[cumrnd](#Content/UserFunctions/cumrnd)|Arithmetic|Round a field to the nearest multiple of the left argument so that the cumulative sums of the rounded values equal the rounded value of the cumulative sums.|`1 cumrnd .1 .4 .7 .4 .2 .1 .6 .3`|cumulative, round
[cumtotal](#Content/UserFunctions/cumtotal)|Sequential|Calculate cumulative total subject to ordering and grouping.|`cumtotal PRINC`|cumulative, total, sum, running, sequential
[cumulative](#Content/UserFunctions/cumulative)|Group|Convert summary function to cumulative function.|`cumulative total CURBAL`|cumulative, running, sequential, progressive
[day](#Content/UserFunctions/day)|Date|Return the day from the date.|`day 20010314`|date, extract, DAY, calendar
[dayfix](#Content/UserFunctions/dayfix)|Date|Reset the days in a date to the last day of the month if too high or to the first day of the month if too low.|`dayfix MTDATE`|date, adjust, correct, end of month, fix
[daysdiffbusinessbond](#Content/UserFunctions/daysdiffbusinessbond)|Date|Subtract business days using the US Bond Market calendar.|`daysdiffbusinessbond DATE_FIELD 20210112`|date, holiday, business
[daysdiffbusinessfederal](#Content/UserFunctions/daysdiffbusinessfederal)|Date|Subtract business days using the US federal Market calendar.|`daysdiffbusinessfederal DATE_FIELD 20210112`|date, holiday, business
[daysminusbusinessbond](#Content/UserFunctions/daysminusbusinessbond)|Date|Subtract business days using the US Bond Market calendar.|`daysminusbusinessbond DATE_FIELD 5`|date, holiday, business
[daysminusbusinessfederal](#Content/UserFunctions/daysminusbusinessfederal)|Date|Subtract business days using the US Federal Holiday calendar.|`daysminusbusinessfederal DATE_FIELD 5`|date, holiday, business
[daysplusbusinessbond](#Content/UserFunctions/daysplusbusinessbond)|Date|Add business days using the US Bond Market calendar.|`daysplusbusinessbond DATE_FIELD 5`|date, holiday, business
[daysplusbusinessfederal](#Content/UserFunctions/daysplusbusinessfederal)|Date|Add business days using the US Federal Holiday calendar.|`daysplusbusinessfederal DATE_FIELD 5`|date, holiday, business
[db](#Content/UserFunctions/db)|Financial|Compute declining balance depreciation on an asset.|`db 1000000 100000 6 1 7`|depreciation, declining, balance, DB, asset
[ddb](#Content/UserFunctions/ddb)|Financial|Compute double declining balance depreciation on an asset.|`ddb 2400 300 10 1 2`|depreciation, double, declining, DDB, asset
[ddiff](#Content/UserFunctions/ddiff)|Date|Actual days difference between two dates.|`CLOSEDATE ddiff PTDATE`|DAYS
[ddiff360](#Content/UserFunctions/ddiff360)|Date|Number of days difference between two dates on a 30/360 basis. Calendar basis day count calculations according to Bond Market Association Uniform Practices/Standard Formulas (SF-44). This function does not distinguish between business days, holidays, and weekends.|`FPDATE ddiff360 ORIGDATE`|date, difference, days, 360, DAYS360
[ddiffbus](#Content/UserFunctions/ddiffbus)|Date|Business days difference between two dates.|`20080216 ddiffbus 20080209 `|date, difference, business, days, NETWORKDAYS
[ddrop](#Content/UserFunctions/ddrop)|Date|Resets the days in a date to 01, makes the date a First of month date|`ddrop MTDATE`|day, date, first, month, reset
[deb](#Content/UserFunctions/deb)|Text|Delete extraneous blanks from a character field.|`deb ' Paul Smith '`|delete, blanks, whitespace, trim, clean
[default](#Content/UserFunctions/default)|Miscellaneous|Default the value of the entire field if the field(s) do not exist. The field list is evaluated from left to right.|`default 'ORIGTERM' 360`|coalesce, fallback, first, non-blank
[defaultident](#Content/UserFunctions/defaultident)|Miscellaneous|Return which field the default function will use.|`defaultident 'ABC,STATE1,CURBAL,MTD,RATE'`|validate, field, exists, check, dictionary
[div](#Content/UserFunctions/div)|Arithmetic|Divide. If denominator is 0, result is zero (tolerant divide). Same as function 'divide' and 'zdiv'.|`RATE div 1200`|divide, division, quotient, math, arithmetic
[dminus](#Content/UserFunctions/dminus)|Date|Subtract days from a date on an actual day count basis. If Date1 is not a legal date, result is 0.|`PTDATE dminus 10`|date, subtract, days, difference, math
[dollarde](#Content/UserFunctions/dollarde)|Financial|Convert a dollar price, expressed as a fraction, into a dollar price expressed as a decimal number.|`32 dollarde 99.03 `|dollar, decimal, fraction, DOLLARDE, convert
[dollarfr](#Content/UserFunctions/dollarfr)|Financial|Convert a dollar price, expressed as a fraction, into a dollar price expressed as a decimal number.|`32 dollarde 99.03`|dollar, fraction, decimal, DOLLARFR, convert
[dplus](#Content/UserFunctions/dplus)|Date|Add days to a date on an actual day count basis. If Date1 is not a legal date, result is 0.|`ASOFDATE dplus 15`|date, add, days, increment, math
[drop](#Content/UserFunctions/drop)|Text|Drop characters from the beginning (or end) of a field.|`3 drop 'ABCDE'`|RIGHT
[dropleft](#Content/UserFunctions/dropleft)|Text|Drop characters from the beginning of a field. Leading blanks will be omitted.|`3 dropleft 'ABCDE'  `|left, right, replace
[dropright](#Content/UserFunctions/dropright)|Text|Drop characters from the end of a field. Trailing blanks will be omitted.|`3 dropright 'ABCDE'  `|left, right, replace
[dtb](#Content/UserFunctions/dtb)|Text|Delete trailing blanks from a character field. Note: this function essentially minimizes the width of a character field.|`dtb Name`|delete, trailing, blanks, trim, right
[dtm](#Content/UserFunctions/dtm)|Date|Convert a date to a 'month' serial number for date arithmetic. The result is the number of months since time 0.|`(dtm PTDATE) minus (dtm FPDATE)`|date, convert, months, serial, number
[dtoq](#Content/UserFunctions/dtoq)|Date|Convert a date field to a character field showing the quarter.|` dtoq ORIGDATE`|date, quarter, convert, format
[dupes](#Content/UserFunctions/dupes)|Miscellaneous|Flag multiple occurrences (duplicates). Note: This does not take into account any selection criteria or omitted loans.|`2 dupes LOANID`|duplicates, duplicate, repeated, multiple, occurrence
[element](#Content/UserFunctions/element)|Text|Check for existence of character(s) in a text string. Return 1 if true.|`PAYHIST element '345'`|contains, character, find, search
[eom](#Content/UserFunctions/eom)|Date|Compute end of month from a date. Also handles leap years.|`eom PTDATE`|EOMONTH
[eq](#Content/UserFunctions/eq)|Relational|Test if two values are exactly equal. Case-sensitive for text.|`RATE eq ORIGRATE`|equal, equals, same, match, compare, comparison
[everyitem](#Content/UserFunctions/everyitem)|Summary|Return every item from a field|`everyitem STATE  `|all, each, list, enumerate
[exist](#Content/UserFunctions/exist)|Summary|Determine if a value exists within the whole field. 1 will be returned if any value in a comma separated list is found.|` exist DEFCODE 'A1'`|exists, contains, find, search, present
[fdrop](#Content/UserFunctions/fdrop)|Text|If the first characters of the field match the text string, replace with blanks.|`'999' fdrop '999234'`|first, drop, remove, strip, trim, prefix
[fieldexists](#Content/UserFunctions/fieldexists)|Summary|Determine if a field exists.|`fieldexists 'CURBAL'`|exists, present, available
[fieldtype](#Content/UserFunctions/fieldtype)|Summary|Determine field type; if field doesn't exist indicate what it is.|`fieldtype 'CURBAL'`|type, data, inspect
[first](#Content/UserFunctions/first)|Miscellaneous|Flag, or select, first X number of loans in the database. Currently, this ignores the OMIT statements.|`first 10`|top, initial, beginning, select, limit
[firstoccur](#Content/UserFunctions/firstoccur)|Relational|Flag first occurrence of each item in a field.|`firstoccur LOANID`|first, initial, occurrence, duplicate, unique
[floor](#Content/UserFunctions/floor)|Arithmetic|Round down (truncate) a numeric field or round down to the nearest multiple of some factor.|`floor 5.73`|FLOOR.MATH
[fmt](#Content/UserFunctions/fmt)|Miscellaneous|Convert a numeric field to text. If the field is already text, nothing is done.|`'I20' fmt LOANID`|format, convert, text, string, TEXT
[fname](#Content/UserFunctions/fname)|Text|Extract the first name from a field containing first name first and last name last.|`fname BORROWER`|first, name, parse, extract, person
[fnb](#Content/UserFunctions/fnb)|Text|First non-blank item from a list of fields.|`fnb LOANID ALTLOANID`|first, non-blank, coalesce, default, fallback
[fnf](#Content/UserFunctions/fnf)|Text|Put first name first.|`fnf ',' remchar 'Smith, Steve'`|first, name, format, reorder, person
[fntriv](#Content/UserFunctions/fntriv)|Summary|First non-blank or non-zero item in a field.|`fntriv LIEN2AMOUNT`|first, non-blank, non-zero, coalesce
[fnz](#Content/UserFunctions/fnz)|Arithmetic|Return first non-zero value from a list of fields or expressions.|`fnz 0 3 4`|first, non-zero, coalesce, default, fallback
[formatdate](#Content/UserFunctions/formatdate)|Date|Format a date as a character field, with the exception of converting to serial. Serial result will be numeric.|`1 formatdate MTDATE`|date, format
[formatdate2](#Content/UserFunctions/formatdate2)|Date|Format a date by specification. Result is text and invalid dates return blank.|`'d' formatdate2 MTDATE`|date, format
[fstrip](#Content/UserFunctions/fstrip)|Text|Extract the first part of a field up to the first occurrence of a particular character. Useful for extracting the first name from a field.|`',' fstrip NAME`|fname, bstrip, lnf
[fv](#Content/UserFunctions/fv)|Financial|Return the future value of periodic payments and a constant interest rate.|`fv 9.5 180 840.86 100000`|future, value, FV, investment, annuity
[ge](#Content/UserFunctions/ge)|Relational|Test whether the left argument is greater than or equal to the right argument.|`RATE ge 8`|greater, equal, compare, comparison, at least, minimum
[getfield](#Content/UserFunctions/getfield)|Text|Get a field from another CAS file. The function does not test for key or row count.|`'c:\folder\filename.cas' getfield 'LOANID'`|lookup, retrieve, field, external, file
[getlimitsjumbo](#Content/UserFunctions/getlimitsjumbo)|Financial|Return the jumbo limit for a ZIP code.|`getlimitsjumbo ZIPCODE UNITS`|jumbo, conforming, limit, mortgage, ZIP
[getlist](#Content/UserFunctions/getlist)|Text|Extract values from a Data Table column and return as a delimited text string.|`getlist 'StateList' 'STATE'`|list, data table, lookup, join, concatenate, delimiter, column
[grand](#Content/UserFunctions/grand)|Summary|Calculate the overall summary of all records. For use in frequency/tables reports. All grouping statements are ignored.|`grand 'total CURBAL'`|total, overall, aggregate, summary, all
[gt](#Content/UserFunctions/gt)|Relational|Test whether the left argument is greater than the right argument.|`RATE gt 8`|greater, larger, more, bigger, compare, comparison
[hash](#Content/UserFunctions/hash)|Text|Return a base64 hash representation of a text field.|`hash STATE`|encrypt, encode, checksum, digest, security
[hasroundingerror](#Content/UserFunctions/hasroundingerror)|Numeric|Check if a numeric field contains any floating-point rounding errors.|`hasroundingerror AMOUNT`|precision, floating-point, rounding, error, accuracy, numeric, quality, isclose, allclose, numpy, python, excel, float, decimal
[high](#Content/UserFunctions/high)|Summary, Statistical|Return the highest / maximum / greatest value in a field or expression.|`high RATE`|maximum, max, greatest, largest, MAX
[ibmstate](#Content/UserFunctions/ibmstate)|Miscellaneous|Convert IBM State Codes ('01', '02', etc.) to standard 2-character postal codes.|`ibmstate '02'`|
[ident](#Content/UserFunctions/ident)|Summary|Test if all values in the field are the same.|`ident STATE`|identical, same, constant, uniform, consistent
[if](#Content/UserFunctions/if)|Logical|Returns one value if a condition is true and another value if it is false.|`if (ORIGINATOR in 'BANKA') (ORIGDATE mplus 360) (MATURITY)`|conditional, ternary, then, else, condition, IIF, case
[in](#Content/UserFunctions/in)|Relational|Test if a value exactly matches any item in a list. Case-sensitive.|`STATE in 'NY,CT,NJ'`|EXACT, list, match, case sensitive, contains
[include](#Content/UserFunctions/include)|Relational|Select values in an interval, including the bounds. The order of bounds makes no difference.|`RATE include 5 10`|between, roo, roc, rco, rcc
[index_foo](#Content/UserFunctions/index_foo)|Text|Extract characters from a text field by position.|`1 2 7 8 9 index 'ABCDEFGHIJ'`|position, substring, extract, MID, chars
[invaliddate](#Content/UserFunctions/invaliddate)|Date|Check for an invalid date. Returns 1 if date is 0, blank, or outside the range 1900/01/01 to 2099/12/31.|`invaliddate 20010315`|date, bad
[invalidzip](#Content/UserFunctions/invalidzip)|Miscellaneous|Check if ZIP code and state are inconsistent. Returns 1 if invalid.|`invalidzip '18704' 'PA'`|ZIP, postal, state
[ipmt](#Content/UserFunctions/ipmt)|Financial|Compute the interest payment for a particular period.|`ipmt 9.5 180 360 100000`|interest, payment, IPMT, loan, mortgage
[irrcf](#Content/UserFunctions/irrcf)|Financial|Calculate the internal rate of return of a series of cashflows. The first cashflow is typically negative as it represents the initial cost. The left argument defaults to 12, which indicates monthly cashflows. For annual cashflows, use 1.|`1 irrcf (-10) 11`|internal, rate, IRR, cashflow
[isbusinessdaybond](#Content/UserFunctions/isbusinessdaybond)|Date|Return 1 if the date is a holiday or holiday observance.|`isbusinessdaybond 20211225`|date, holiday, business
[isbusinessdayfederal](#Content/UserFunctions/isbusinessdayfederal)|Date|Return 1 if the date is a holiday or holiday observance.|`isbusinessdayfederal 20211225`|date, holiday, business
[isfha](#Content/UserFunctions/isfha)|Financial|Determine whether a loan falls within the 2026 or 2027 FHA limits.|`isfha BALANCE ZIPCODE UNITS`|FHA, conforming, limit, mortgage, loan
[isholiday](#Content/UserFunctions/isholiday)|Date|Return the name of the US federal holiday.|`isholiday 20211225`|date, holiday, business
[isjumbo](#Content/UserFunctions/isjumbo)|Financial|Determine whether a mortgage conforms to the 2026 or 2027 limits according to Fannie Mae and Freddie Mac guidelines.|`isjumbo BALANCE ZIPCODE UNITS`|jumbo, conforming, limit, mortgage, loan
[isroundingerror](#Content/UserFunctions/isroundingerror)|Numeric|Identify which values in a numeric field have floating-point rounding errors.|`isroundingerror AMOUNT`|precision, floating-point, rounding, error, accuracy, numeric, quality, flag, isclose, allclose, numpy, python, excel, float, decimal
[kurt](#Content/UserFunctions/kurt)|Statistical, Summary|Kurtosis of a sample distribution.|`kurt RATE`|kurtosis, statistical, distribution, KURT
[largest](#Content/UserFunctions/largest)|Relational|Find the largest records in each category|`largest 10 CURBAL`|biggest, maximum, top, highest, greatest
[lastoccur](#Content/UserFunctions/lastoccur)|Relational|Flag the last occurrence of each item in a field. When a field value repeats two or more times, flags the last occurrence.|`lastoccur LOANID`|last, final, occurrence, duplicate, unique
[le](#Content/UserFunctions/le)|Relational|Test whether the left argument is less than or equal to the right argument.|`RATE le 8.5`|less, equal, compare, comparison, at most, maximum
[length](#Content/UserFunctions/length)|Text|Find the length of a string up to the last non-blank character|`length 'ABC'`|LEN
[listin](#Content/UserFunctions/listin)|Relational|'listin' is similar to 'in', except 'listin' expects the left argument to be a text field with multiple values separated by commas. If the left argument contains only a single value, then 'listin' is equivalent to 'in'.|`ERRORLIST listin 'E1'`|contains, search, find, match, list, comma-separated
[ljust](#Content/UserFunctions/ljust)|Text|Move text to the leftmost position. Leading blanks are moved to the end of the field.|`ljust ' Steve '`|left, justify, align, pad
[lname](#Content/UserFunctions/lname)|Text|Extract the last name from a field that has the first name first and the last name last. Suffixes (JR, SR, II, III, IV, MD) are stripped out.|`lname BORROWER`|last, name, surname, parse, extract, person
[lnf](#Content/UserFunctions/lnf)|Text|Put the last name first.|`lnf 'Steve Smith' cat ','`|last, name, first, format, reorder, person
[log](#Content/UserFunctions/log)|Arithmetic|Return the logarithm of the argument.|`log 1 plus RATE divide 1200 `|logarithm, natural, LOG, LN, LOG10, math
[lookup](#Content/UserFunctions/lookup)|Miscellaneous|Populate a field by looking up values in another CAS file (the 'Lookup file') or data table (the 'Lookup table').|`PENALTY gt (STATE lookup 'c:\subdir\file.cas' 'STATE' 'MAXPENALTY') `|search, find, retrieve, join, VLOOKUP, match
[lookupdatatable](#Content/UserFunctions/lookupdatatable)|Miscellaneous|Look up a value in a 2D Data Table by matching column and row criteria|`lookupdatatable 'RateTable' TERM LTV 0`|lookup, table, two-dimensional, search, find, range, matrix
[lookupdatatablecheck](#Content/UserFunctions/lookupdatatablecheck)|Miscellaneous|Check whether each pair of column and row values has a matching entry in a 2D Data Table|`lookupdatatablecheck 'RateTable' TERM LTV 0`|lookup, table, two-dimensional, validate, check, range, match
[low](#Content/UserFunctions/low)|Summary, Statistical|Return the lowest, minimum, or smallest value in a field or expression.|`low (2 3 5 1 2)`|range, rangenz, high, lownz
[lowercase](#Content/UserFunctions/lowercase)|Text|Convert all uppercase characters in a text field to lowercase.|`lowercase NAME`|lower, case, text, convert, LOWER
[lownz](#Content/UserFunctions/lownz)|Summary, Statistical|Smallest value of a field or expression that is greater than zero.|`lownz (2 3 0 5 1 2)`|range, rangenz, low, high
[lt](#Content/UserFunctions/lt)|Relational|Test whether left argument is less than the right argument.|`RATE lt 8.5`|less, smaller, fewer, lower, compare, comparison
[makebusinessdaybond](#Content/UserFunctions/makebusinessdaybond)|Date|Return the current or first US Bond Market business day.|`makebusinessdaybond 20211225`|date, holiday, business
[makebusinessdayfederal](#Content/UserFunctions/makebusinessdayfederal)|Date|Return the current or first US federal business day.|`makebusinessdayfederal 20211225`|date, holiday, business
[makechar](#Content/UserFunctions/makechar)|Miscellaneous|Convert a numeric field to a text field. Supplying a left argument will first make the field numeric. This might cause some values to be zero.|`makechar LOANID`|convert, text, string, character, format
[makedate](#Content/UserFunctions/makedate)|Date|Convert a text or numeric field to a date field using a specified date format. Any character except '1234567890' may be used as a delimiter. If a date format is not specified, CAS will make an intelligent guess.|`makedate FIELD`|date, convert, parse, DATEVALUE, format
[makenum](#Content/UserFunctions/makenum)|Miscellaneous|Convert a field from text to numeric, ignoring various symbols such as $ and %. If the field is already numeric, leave it alone. If the field contains erroneous data, make it 0. The makenum function will always default to US currency. For European currency, set the optional left argument to 1.|`makenum LOANID`|convert, numeric, number, parse, VALUE
[maketext](#Content/UserFunctions/maketext)|Miscellaneous|Convert a numeric field to a text field. Supplying a left argument will first make the field numeric. This might cause some values to be zero.|`maketext LOANID`|convert, text, string, format, TEXT
[makeunique](#Content/UserFunctions/makeunique)|Miscellaneous|Make values in a field unique by appending 1, 2,3 ...etc.|`makeunique LOANID`|unique, distinct
[makezip](#Content/UserFunctions/makezip)|Miscellaneous|Convert a text or numeric field to a well-formatted 5 character ZIP code, adding leading zeros where necessary.|`makezip 5501`|ZIP, code, format, postal, pad
[map](#Content/UserFunctions/map)|Text|Map field values to new values using one of three syntax forms.|`OWNOCC map '1/P;2/S;3/S'`|translate, convert, substitute, recode, switch, remap, replace, code, field codes, fieldcode
[mapcount](#Content/UserFunctions/mapcount)|Text|Count character maps within a string. A 'map' is a consecutive string of the same character. For example, the string '011122210011' contains three '1' maps and one '2' map.|`mapcount '01112221011' '1'`|count, consecutive, runs, pattern
[max](#Content/UserFunctions/max)|Arithmetic|Choose the greater of two values.|`FLOOR max RATE plus MARGIN`|high
[maxfield](#Content/UserFunctions/maxfield)|Summary, Statistical|Alias for high. Return the largest value in a field or expression.|`maxfield RATE`|high, max, maximum, field, largest
[mdiff](#Content/UserFunctions/mdiff)|Date|Months difference between two dates, ignoring days.|`1 plus MTDATE mdiff FPDATE`|DATEDIF
[median](#Content/UserFunctions/median)|Summary, Statistical|The middle value when the number of records is odd; the mean of the two middle values when the number of records is even.|`median APPVAL`|middle, statistical, central, MEDIAN, percentile
[mersmin](#Content/UserFunctions/mersmin)|Miscellaneous|Create a MERS System Mortgage Identification Number (MIN) as described in the MERS Procedures Manual - Release 11.0 - 5/23/05.|`'9494567-' mersmin '012456789'`|MERS, MIN, mortgage, identifier, generate
[middle](#Content/UserFunctions/middle)|Miscellaneous|Get the middle value of three fields.|`middle TERM RTERM 0`|mid, center, median, between, choose
[min](#Content/UserFunctions/min)|Arithmetic|Choose the lesser of two values.|`ORIGBAL min CURBAL`|low
[minfield](#Content/UserFunctions/minfield)|Summary, Statistical|Alias for low. Return the smallest value in a field or expression.|`minfield RATE`|low, min, minimum, field
[minus](#Content/UserFunctions/minus)|Arithmetic|Subtract one value from another.|`2 minus 2`|subtract, difference, math, arithmetic
[mminus](#Content/UserFunctions/mminus)|Date|Subtract months from a date. If DATE1 = 0, the result is 0.|`MTDATE mminus ORIGTERM`|date, subtract, months, difference, EDATE
[mod](#Content/UserFunctions/mod)|Arithmetic|Return the remainder when the right argument is divided by the left argument.|`3 mod 11`|modulo, remainder, MOD, divide, residue, math
[mode](#Content/UserFunctions/mode)|Summary, Statistical|Return the most frequently occurring value (statistic). If more than one, choose the value which occurs first.|`mode STATE`|most, frequent, common, MODE, statistical
[month](#Content/UserFunctions/month)|Date|Return the month from a date.|`month ORIGDATE`|date, extract, MONTH, calendar
[monthname](#Content/UserFunctions/monthname)|Date|Return the month name.|`monthname 20210601`|Date
[mplus](#Content/UserFunctions/mplus)|Date|Add a specified number of months to a date. If Date1 is not a legal date, the result is 0.|`ORIDATE mplus ORIGTERM`|date, add, months, increment, EDATE
[mtd](#Content/UserFunctions/mtd)|Date|Convert months since time 0 to a date.|`mtd MONTHS`|date, convert, months, serial, number
[ne](#Content/UserFunctions/ne)|Relational|Flag unequal values.|`2 ne 1 2 3`|eq, in
[next](#Content/UserFunctions/next)|Sequential|Get the next (nth) ordered item. If ordering is not specified, get from the next physical record. If last item in group, result is 0 or blank.|`next LOANBAL DATE LOANID`|lag, lead
[nnz](#Content/UserFunctions/nnz)|Arithmetic|Get the nth non-zero item.|`1 nnz VALUE1 VALUE2 VALUE3 VALUE4`|nth, non-zero, select, index, pick, choose
[normdist](#Content/UserFunctions/normdist)|Statistical|Return the normal cumulative distribution for the specified mean and standard deviation. If mean and/or standard deviation are not specified, calculates the sample mean and standard deviation from the data.|`normdist FIELD `|normal, distribution, NORM.DIST, cumulative, probability, statistical
[norminv](#Content/UserFunctions/norminv)|Statistical|Return the inverse of the standard normal cumulative distribution (mean = 0, standard deviation = 1).|`normsinv .975`|normal, distribution, inverse, NORM.INV, probability, statistical
[normsdist](#Content/UserFunctions/normsdist)|Statistical|Return the standard normal cumulative distribution (mean = 0, standard deviation = 1).|`normsdist 1.96`|standard, normal, distribution, NORM.S.DIST, probability, statistical
[normsinv](#Content/UserFunctions/normsinv)|Statistical|Return the inverse of the standard normal cumulative distribution (mean = 0, standard deviation = 1).|`normsinv .975`|standard, normal, distribution, inverse, NORM.S.INV, statistical
[not](#Content/UserFunctions/not)|Relational|Reverse the values of a selection statement.|`not STATE in 'NY,NJ,CT'`|boolean, logical, negate, inverse, reverse, opposite
[notlistin](#Content/UserFunctions/notlistin)|Relational|Return items in the field that are not in the specified list.|`FIELD notlistin 'A,B'`|contains, search, exclude, not in, filter
[nper](#Content/UserFunctions/nper)|Financial|Return the number of periods for an investment based on periodic constant payments and a constant interest rate.|`nper 9.5 841 100000`|periods, NPER, payment, loan, investment
[npv](#Content/UserFunctions/npv)|Financial|Compute the present value for varying monthly cash flows.|`6.25 npv 150 90 100 200`|net, present, value, NPV, cashflow
[nra](#Content/UserFunctions/nra)|Financial|Compute the next rate adjustment date given any rate adjustment date as a reference point, an 'As Of Date', and a rate adjustment period.|`nra FRADATE PTDATE RFREQ`|next, rate, adjustment, ARM, mortgage
[number](#Content/UserFunctions/number)|Sequential|Number the records from 1 to N.|`number`|sequential, row, number, index, counter
[numrecs](#Content/UserFunctions/numrecs)|Miscellaneous|Return the total number of records in the database.|`numrecs`|count, records, total, rows
[numtotext](#Content/UserFunctions/numtotext)|Text|Convert a Numeric Field to a Text Field with full precision|`numtotext RATE`|convert, text, string, numeric, precision, format
[nzmin](#Content/UserFunctions/nzmin)|Arithmetic|Choose the smaller value, ignoring zeros.|`PRPRICE nzmin PROPVAL `|minimum, non-zero, ignore, zero
[nzwa](#Content/UserFunctions/nzwa)|Summary|Compute the weighted average of a field or expression, excluding zeros.|`nzwa RATE CURBAL `|wa, wadate, Weighted Average, Average, Non-Zero, NonZero, Non-Zero Weighted Average, Non-Zero Weighted Avg, Non-Zero Weighted Avg, Non Zero Weighted Average, Non Zero Weighted Avg, Non Zero Weighted Avg
[nzwadate](#Content/UserFunctions/nzwadate)|Summary|Calculate an 'average' date excluding zero.|`nzwadate MATDATE CURBAL`|wa, wadate, Weighted Average, Average, Non-Zero, NonZero, Non-Zero Weighted Average, Non-Zero Weighted Avg, Non-Zero Weighted Avg, Non Zero Weighted Average, Non Zero Weighted Avg, Non Zero Weighted Avg
[occurrences](#Content/UserFunctions/occurrences)|Miscellaneous|Number of times a particular item occurs in a field|`occurrences '10001'`|count, frequency, times, appears
[okdate](#Content/UserFunctions/okdate)|Date|Check for a valid date. Must be between 1900/01/01 and 2099/12/31|`okdate 20010315`|date, validate, valid, check
[okphone](#Content/UserFunctions/okphone)|Miscellaneous|Test for valid phone numbers. The phone number field should be 12 characters wide in the form of: 570-963-2036. The delimiter (-) can be any character.|`okphone PHONENUMBER `|phone, telephone
[okstate](#Content/UserFunctions/okstate)|Miscellaneous|Check for valid 2-character postal codes.|`okstate 'PA'`|state, validate, postal, code
[or](#Content/UserFunctions/or)|Logical|The logical 'or' returns the Boolean value 1 if either or both arguments are true, and returns 0 otherwise.|`(RATE gt 7) or (ORIGRATE gt7)`|boolean, logical, either, union
[partition](#Content/UserFunctions/partition)|Sequential|Partition a weighted list into approximately n equal parts|`3 partition 65 34 38 21 33 1 91 78 39 72`|split, group, weighted
[payhistclean](#Content/UserFunctions/payhistclean)|Financial|Result is a paystring forced to be valid. A worst-case scenario is assumed.|`payhistclean'000012500000'`|payment history, payhist
[payhistmax](#Content/UserFunctions/payhistmax)|Financial|Maximum numeric digit.|`payhistmax '000012500700'`|payment history, payhist
[payhistpaymentmade](#Content/UserFunctions/payhistpaymentmade)|Financial|Result is a corresponding string of 0's and 1's indicating if payment was made in that period or not. An invalid payment string yields an asterisk.|`payhistpaymentmade '000000000000'`|payment history, payhist
[payhistpaymentsmade](#Content/UserFunctions/payhistpaymentsmade)|Financial|Return a corresponding string indicating the number of payments made in each period. An invalid payment string yields an asterisk.|`payhistpaymentsmade '000000000000'`|payment history, payhist
[payhisttimes30](#Content/UserFunctions/payhisttimes30)|Financial|Result is the number of times 30 days or more delinquent in the last|`payhisttimes30 '00001220000000000'`|payment history, payhist
[payhisttimes60](#Content/UserFunctions/payhisttimes60)|Financial|Result is the number of times 60 days or more delinquent in the last|`payhisttimes60 '00111123000000000'`|payment history, payhist
[payhisttimes90](#Content/UserFunctions/payhisttimes90)|Financial|Result is the number of times 90 days or more delinquent in the last|`payhisttimes60 '001111233300000000'`|payment history, payhist
[payhistvalidate](#Content/UserFunctions/payhistvalidate)|Financial|Result is a boolean indicating if the string is a valid payment history string or not.|`payhistvalidate '000012500000'`|payment history, payhist
[pct](#Content/UserFunctions/pct)|Summary|Calculate a percentage across a row when used in a report, not up and down the column.|`pct CURBAL (PROPTYPE in 'SF,SFD,SFA')`|pct, percent, percentacross, percentbycount, percentdown
[percent](#Content/UserFunctions/percent)|Group|Calculate the percentage of the total of the current group.|`percent CURBAL`|pct, percentacross, percentdown, percent, percentbycount
[percentacross](#Content/UserFunctions/percentacross)|Summary|Calculate a percentage across a row when used in a report, not up and down the column.|`percentacross CURBAL (PROPTYPE in 'SF,SFD,SFA')`|pct, percent, percentacross, percentbycount, percentdown
[percentbybalance](#Content/UserFunctions/percentbybalance)|Group|Calculate the percentage of the total balance of a group.|`percentbybalance CURBAL`|percentbybalance, pct, percentacross, percentdown, percent, percentbycount
[percentbycount](#Content/UserFunctions/percentbycount)|Group|Calculate the percentage of the total of the current group.|`percentbycount CURBAL`|pct, percentacross, percentdown, percent
[percentc](#Content/UserFunctions/percentc)|Group|Calculate the cumulative percentage of the total down a column of groups.|`percentc CURBAL`|percent, percentage, column, group, ratio
[percentdown](#Content/UserFunctions/percentdown)|Group|Calculate the percentage of the total of the current group.|`percentdown CURBAL`|pct, percentacross, percentdown, percent, percentbycount
[phrasesearch](#Content/UserFunctions/phrasesearch)|Text|Search for an occurrence of any of the phrases in the right argument. Case will be ignored.|`NAME phrasesearch 'Adam A,Gram Parsons'`|find, search, contains, match, phrase
[plus](#Content/UserFunctions/plus)|Arithmetic|Function adds two values.|` 2 plus 2 `|add, subtract
[pmt](#Content/UserFunctions/pmt)|Financial|Compute principal and interest payment. Replaces pandi and pandi360.|`pmt 9.5 360 100000`|payment, PMT, principal, interest, loan
[pmt1](#Content/UserFunctions/pmt1)|Financial|Compute principal and interest payment. Replaces pandi and pandi360.|` pmt 9.5 360 100000 `|payment, PMT, principal, interest, loan
[power](#Content/UserFunctions/power)|Arithmetic|Raise a value to a power|`RATE power 2`|exponent, raise, POWER
[ppmt](#Content/UserFunctions/ppmt)|Financial|Compute principal payment for a particular period|`ppmt 9.5 180 360 100000`|principal, payment, PPMT, loan, mortgage
[previous](#Content/UserFunctions/previous)|Sequential|Get the previous (nth) ordered item. If ordering is not specified, get from the previous physical record. If first item in group, result is 0 or blank.|`previous LOANBAL DATE LOANID`|lag, lead
[prevworkday](#Content/UserFunctions/prevworkday)|Date|Get the previous workday (excluding weekends and holidays).|` prevworkday 20050706  `|date, business, workday, previous, WORKDAY
[price](#Content/UserFunctions/price)|Financial|Price at loan level.|`price 8.25 6 9.5 360`|bond, security, PRICE, yield, valuation
[propercase](#Content/UserFunctions/propercase)|Text|Convert to proper case. Capitalize all first letters following any non-alpha character.|`propercase NAME`|case, capitalize, text, convert, PROPER
[ptile](#Content/UserFunctions/ptile)|Summary, Statistical|Find the nth percentile of a set of data. The 25th percentile is the first quartile; the 50th percentile is the median; the 75th percentile is the third quartile.|`ptile CURBAL 50`|percentile, decile
[pv](#Content/UserFunctions/pv)|Financial|Returns the present value of an investment; the total amount that a series of future payments is worth now.|`pv 9.5 360 840.86`|present, value, PV, investment, annuity
[ramp](#Content/UserFunctions/ramp)|Miscellaneous|Ramp from starting point to ending point.|`ramp .2 5 1`|linear, interpolate, gradient, range, scale
[randnum](#Content/UserFunctions/randnum)|Relational|Generate random numbers.|`randnum 1 100`|random, number, generate, rand
[random](#Content/UserFunctions/random)|Relational|Generate a random sample of records.|`random 5 `|sample, select, rand, pick
[randpct](#Content/UserFunctions/randpct)|Relational|Generate a random percentage of records.|`randpct 10`|random, sample, percent, select
[range](#Content/UserFunctions/range)|Summary|Return the formatted low and high range for a numeric field, optionally filtered by a selection vector.|`range NUMFIELD 'P<$>CF16.2'`|rangenz, low, lownz, high
[rangenz](#Content/UserFunctions/rangenz)|Summary|Returns the formatted low and high range for a numeric field. The low range will be the first value greater than zero.|`rangenz NUMFIELD 'P<$>CF16.2'`|range, low, lownz, high
[rank](#Content/UserFunctions/rank)|Sequential|Order numeric items.|`rank FICO`|ranking, order, sort, position, RANK
[rate](#Content/UserFunctions/rate)|Financial|Returns the interest rate per period of a loan or annuity for level cashflows (last payment may differ).|`rate 360 841 100000`|interest, RATE, loan, payment, APR
[ratecon](#Content/UserFunctions/ratecon)|Financial|Convert rate to bond equivalent yield, mortgage yield, or effective annual yield.|`ratecon MORTYIELD 12 2 `|rate, convert, yield, bond, equivalent
[ratio](#Content/UserFunctions/ratio)|Summary|Produces the ratio of two percentages, where the numerator is the percentage:|`ratio CURBAL (RATETYPE in 'A') (DELQ gt 1)`|percentage, percent, ratio, fraction, divide, proportion
[ratiototal](#Content/UserFunctions/ratiototal)|Group|Ratio of row percentage to total percentage.|` ratiototal CURBAL (LTV>80)`|percentage, percent, ratio, total, proportion
[rcc](#Content/UserFunctions/rcc)|Relational|Determines if field values fall within a numeric range, including the lower and upper bounds.|`RATE rcc 5 6`|roc, rco, roo, include, between
[rco](#Content/UserFunctions/rco)|Relational|Determine if field values fall within a numeric range, excluding the upper bound.|`RATE rco 5 6`|roo, rcc, include, between
[rec](#Content/UserFunctions/rec)|Miscellaneous|Applies a summary function to each record in the group.|`(ISSNAM rec mode) MOODID (PORT in 'D1') `|record, apply, function, each, unique, key, group
[recavg](#Content/UserFunctions/recavg)|Miscellaneous|Average for unique values of a key field.|`recavg CURBAL LOANID`|record, average, unique, key, mean, group, aggregate
[recfntriv](#Content/UserFunctions/recfntriv)|Miscellaneous|Combination of rec and fntriv. Get first non blank for all the records with the same key. |`LOANID recfntriv LOANPURP`|first, non-blank, non-zero, record, unique
[recmax](#Content/UserFunctions/recmax)|Miscellaneous|Get the maximum value for all records with the same key.|`recmax MTDATE LOANID`|low, high
[recmin](#Content/UserFunctions/recmin)|Miscellaneous|Get the minimum value for all records with the same key. |`recmin MTDATE LOANID`|low, high
[recminnz](#Content/UserFunctions/recminnz)|Miscellaneous|Get the minimum value greater than zero for all records with the same key. |`recminnz MTDATE LOANID`|low, high, recmin
[recnumber](#Content/UserFunctions/recnumber)|Sequential|Assign group numbers to unique key values.|`recnumber STATE`|number, group, sequential, count, group number
[record](#Content/UserFunctions/record)|Miscellaneous|Select the nth Record|`record 25`|select, nth, row, pick, index
[rectotal](#Content/UserFunctions/rectotal)|Miscellaneous|Total a field for unique values of a key field.|`rectotal CURBAL LOANID`|record, total, sum, unique, key, group, aggregate
[regexindex](#Content/UserFunctions/regexindex)|Text|Locate the starting position(s) of one or more search matches.|`regexindex EMAIL '@'`|regex, regular, position, find
[regexlength](#Content/UserFunctions/regexlength)|Text|Return the length of each search match in the row.|`regexlength TEXT '\b\w+\b'`|regex, regular, length, match
[regexmatch](#Content/UserFunctions/regexmatch)|Text|Return the number of matches for the row.|`regexmatch PAYHIST '[XYZ]'`|regex, regular, match, count
[regexreplace](#Content/UserFunctions/regexreplace)|Text|Replace search matches with replacement text. This function has special use cases that are enabled by changing the ResultRule parameter.|`0 regexreplace '123XXXXXXXXRRRGGG' 'X+R' 'R'`|regex, regular, replace, substitute
[regexsearch](#Content/UserFunctions/regexsearch)|Text|Return string(s) that match regular expression search criteria.|`0 regexsearch NAME '((?<!\w)WI\w+)|RO|ST' `|regex, regular, search, find
[remainingcount](#Content/UserFunctions/remainingcount)|Group|Record(s) remaining not including the current group.|`remainingcount LOANID`|count, remaining, left
[remchar](#Content/UserFunctions/remchar)|Text|Remove blanks or specified characters from a field, squeezing text to the left.|`'-/%' remchar FIELDNAME  `|remove, delete, strip, character, clean
[removenonalphanumeric](#Content/UserFunctions/removenonalphanumeric)|Text|Remove non-alphanumeric characters from a text field, replacing them with spaces.|`removenonalphanumeric '123-45-6789' `|
[removesinglequotes](#Content/UserFunctions/removesinglequotes)|Text|Remove single quotes from a text field.|`removesinglequotes ADDRESS`|
[repeat](#Content/UserFunctions/repeat)|Text|Repeat a character or string by a specified number of times.|`3 repeat 'X'`|REPT
[replacechar](#Content/UserFunctions/replacechar)|Text|Replace characters in a text field.|`replacechar LOANID '/' '-' `|replace, substitute, change, character, SUBSTITUTE
[replacestring](#Content/UserFunctions/replacestring)|Text|Find and replace a character string in a text field.|`replacestring DELQ '111' '369'  `|replace, substitute, find, change, text
[residue](#Content/UserFunctions/residue)|Arithmetic|Return the remainder when the right argument is divided by the left argument.|`3 residue 11`|remainder, modulo, MOD, divide, math
[rjust](#Content/UserFunctions/rjust)|Text|Move text to the rightmost position. Trailing blanks are moved to the beginning of the field.|`rjust 'Steve '`|right, justify, align, pad
[roc](#Content/UserFunctions/roc)|Relational|Determine if a field value falls within a numeric range, excluding the lower bound.|`RATE roc 5 6`|roc, rco, roo, include, between
[rollbal](#Content/UserFunctions/rollbal)|Financial|Roll balance forward or backward to a specified date. To round to the nearest penny on each iteration (useful for tying out with a servicer), use a left argument to specify the first roll-to dates for forward and backward rolling.|`rollbal 16500000 8.420 125936.42 20040701 20040801 2`|roll, balance, forward, backward, mortgage
[roo](#Content/UserFunctions/roo)|Relational|Determine if a field value falls within a numeric range, excluding both bounds.|`RATE roo 5 6`|roc, rco, rcc, include, between
[root](#Content/UserFunctions/root)|Arithmetic|Find the root of a value.|`root NUMFIELD`|square, cube, radical, math
[rotate](#Content/UserFunctions/rotate)|Text|Rotate or reverse the characters in a text field.|`rotate 'ABCDE' `|reverse, flip, backwards, mirror
[round](#Content/UserFunctions/round)|Arithmetic|Rounds Y to the nearest multiple of X.|`round 5.2 6.5 7.8 `|rounding, ROUND, MROUND, nearest, math
[rounddown](#Content/UserFunctions/rounddown)|Arithmetic|Round down (truncate) a numeric field or round down to the nearest multiple of some factor.|`rounddown 5.73`|FLOOR.MATH
[roundup](#Content/UserFunctions/roundup)|Arithmetic|Round up a number to the next highest integer or to the nearest multiple of some factor.|`roundup RATE`|CEILING.MATH
[rsq](#Content/UserFunctions/rsq)|Summary|R-squared statistic between two fields.|`FICO rsq LTV  `|r-squared, correlation, regression, RSQ, statistical
[scale](#Content/UserFunctions/scale)|Arithmetic|Move the decimal in a numeric field.|` 2 scale PANDI  `|multiply, decimal, adjust, math
[sdev](#Content/UserFunctions/sdev)|Statistical, Summary|Sample standard deviation from the mean.|`sdev RATE`|standard, deviation, statistical, STDEV, variance
[sequence](#Content/UserFunctions/sequence)|Sequential|Order numeric items.|`sequence STATE`|order, sort, arrange, rank, sequential
[skew](#Content/UserFunctions/skew)|Statistical, Summary|Skewness of a sample distribution.|`skew RATE `|skewness, statistical, distribution, SKEW
[sln](#Content/UserFunctions/sln)|Financial|Compute straight-line depreciation on an asset.|`sln 30000 7500 10`|depreciation, straight-line, SLN, asset
[smallest](#Content/UserFunctions/smallest)|Relational|Find the smallest records in each category.|`smallest 10 CURBAL `|minimum, bottom, lowest, least
[ss](#Content/UserFunctions/ss)|Text|Search for partial text matches within a field. Case-insensitive.|`NAME ss 'PAUL'`|string, search, find, contains, locate, partial, substring, case insensitive, text, wildcard
[startingcount](#Content/UserFunctions/startingcount)|Group|Records remaining, including the current group.|`startingcount LOANID `|count, starting, remaining, beginning
[statetocode](#Content/UserFunctions/statetocode)|Text|Convert a full state name to a two-character state code.|`statetocode STATE`|state, fips
[statetofips](#Content/UserFunctions/statetofips)|Text|Convert a two-character state code to a state FIPS code.|`statetofips STATE`|state, fips
[statetoname](#Content/UserFunctions/statetoname)|Text|Convert a two-character state code to a full name.|`statetoname STATE`|state, fips
[stringsort](#Content/UserFunctions/stringsort)|Text|Sorts delimited values within each row of a column. The sorting is case-insensitive.|`',' stringsort FIELD 1 `|sort, order, arrange, alphabetize, delimited
[substr](#Content/UserFunctions/substr)|Text|Select a substring from a field. Note: if length is a field, the result will be padded with blanks.|`substr PAYHIST 4 9 `|substring, extract, portion, MID
[substrpos](#Content/UserFunctions/substrpos)|Text|Locate the starting position of a substring in a field.|`substrpos 'ABC' 'BC' `|position, find, locate, search, FIND, index
[sum](#Content/UserFunctions/sum)|Summary|Sum the values in a field or expression.|`sum CURBAL`|SUM, SUMIF
[sumchars](#Content/UserFunctions/sumchars)|Text|Count the number of occurrences of particular characters in a field.|`PAYHIST sumchars '01'`|count, character, occurrences, frequency
[sumdigits](#Content/UserFunctions/sumdigits)|Text, Numeric|Sum the individual digit characters (0-9) in a text string.|`sumdigits '01x34'`|sum, digits, total, parse, numeric, checksum
[sumrnd](#Content/UserFunctions/sumrnd)|Arithmetic|Round values so that the sum of the rounded values equals the rounded sum. For example, this will ensure that numbers total 100%.|`sumrnd 42.35 38.45 19.20  `|sum, round, total, percentage
[table](#Content/UserFunctions/table)|Miscellaneous|Look up a value in a table based on row and column keys. If a row or column does not exist, pad with zero or blank. If only one key is specified, select from the dimension that has multiple items.|`'RATING' table 'AAA+' 'MOODY' `|lookup, matrix, two-dimensional, INDEX, retrieve
[take](#Content/UserFunctions/take)|Text|Take characters from the beginning (or end) of a field.|`3 take 'ABCDE'  `|substring, extract, left, right, chars
[takeleft](#Content/UserFunctions/takeleft)|Text|Take characters from beginning of a field. Leading and trailing blanks will be omitted.|`3 takeleft 'ABCDE'  `|left, right
[takeright](#Content/UserFunctions/takeright)|Text|Take characters from end of a field. Trailing and leading blanks will be omitted.|`3 takeright 'ABCDE'  `|right, left
[tbilleq](#Content/UserFunctions/tbilleq)|Financial|Return Bond-Equivalent yield on a treasury bill|`tbilleq 19990331 19990601 9.14 `|treasury, bill, yield, TBILLEQ, bond
[tbillprice](#Content/UserFunctions/tbillprice)|Financial|Compute yield on a treasury bill|`tbillyield 20061115 20070223 97.569 `|treasury, bill, price, TBILLPRICE, bond
[tbillyield](#Content/UserFunctions/tbillyield)|Financial|Compute yield on a treasury bill|`tbillyield 20061115 20070223 97.569`|treasury, bill, yield, TBILLYIELD, bond
[tc](#Content/UserFunctions/tc)|Text|Returns backspace, newline, linefeed and horizontal tab|`tc`|tab, newline, linefeed, backspace, control, character
[times](#Content/UserFunctions/times)|Arithmetic|Multiplication. If dyadic, performs multiplication If monadic, returns the sign of the right argument If argument is positive, returns 1, if zero, returns 0, and if negative returns -1.|`2 times 3`|multiply, product, sign, math, arithmetic
[timestamp](#Content/UserFunctions/timestamp)|Date|Returns current date/time according to user specified format.|`timestamp 'd'`|date, time, current, NOW, datetime
[tochar](#Content/UserFunctions/tochar)|Miscellaneous|Convert a numeric field to a text field|`tochar LOANID `|convert, text, string, character, format
[todate](#Content/UserFunctions/todate)|Date|Convert text or numeric data to dates.|`Y/M/D todate FIELD`|date, datetime, makedate, convert, excel, serial
[today](#Content/UserFunctions/today)|Date|Returns today's date.|`tochar LOANID `|date, current, now, TODAY
[tokenmatch](#Content/UserFunctions/tokenmatch)|Text|Returns a comma-separated list of matching tokens from field 1 found in field 2.|`',' tokenmatch SEARCHTERMS SEARCHFIELD`|find, search, token, match
[top](#Content/UserFunctions/top)|Summary|Returns statistics on the most frequently occurring records.|`1 top 3 STATE CURBAL`|frequency, most, common, popular, ranking
[toprange](#Content/UserFunctions/toprange)|Summary|Returns statistics on the most frequently occurring records for a range of positions.|`2 toprange 2 4 STATE`|frequency, most, common, popular, ranking, range, subset
[toprangeselect](#Content/UserFunctions/toprangeselect)|Relational|Returns a boolean selection of records matching a range of most frequently occurring values.|`toprangeselect 2 5 STATE`|frequency, most, common, popular, ranking, selection, filter, boolean, range, subset
[topselect](#Content/UserFunctions/topselect)|Relational|Returns a boolean selection of records matching the top N most frequently occurring values.|`topselect 3 STATE`|frequency, most, common, popular, ranking, selection, filter, boolean
[topx](#Content/UserFunctions/topx)|Summary|Returns the top Nth of the most frequently occurring records.|`1 topx 3 STATE CURBAL`|frequency, most, common, top, ranking
[topxselect](#Content/UserFunctions/topxselect)|Relational|Returns a boolean selection of records matching the Nth most frequently occurring value.|`topxselect 3 STATE`|frequency, most, common, popular, ranking, selection, filter, boolean, nth
[total](#Content/UserFunctions/total)|Summary|Sum the values in a field or expression.|`total CURBAL`|SUM, SUMIF
[trim](#Content/UserFunctions/trim)|Text|Delete extraneous blanks from a character field.|`trim ' Paul  Smith '`|delete, blanks, whitespace, trim, clean, deb
[uligenerate](#Content/UserFunctions/uligenerate)|Miscellaneous|Generates a ULI with a check digit.|`uligenerate LEIANDIDFIELD`|ULI, generate, identifier
[ulivalidate](#Content/UserFunctions/ulivalidate)|Miscellaneous|Checks if a ULI with a check digit is valid.|`validzip '18510' 'PA'  `|ULI, identifier
[uniqpct](#Content/UserFunctions/uniqpct)|Group|Calculate the percentage of total unique items in each group.|`uniqpct LESSEE`|unique, percent, percentage, distinct, ratio
[unique](#Content/UserFunctions/unique)|Summary|Number of unique items in a field.|`unique NAME `|distinct, unrepeated, count
[uniquevals](#Content/UserFunctions/uniquevals)|Summary|Lists all (or some) unique values.|`uniquevals PROPTYPE `|distinct, list, values, enumerate
[uppercase](#Content/UserFunctions/uppercase)|Text|Convert all lowercase characters to uppercase.|`uppercase NAME `|upper, case, text, UPPER
[validdate](#Content/UserFunctions/validdate)|Date|Check for a valid date. Must be between 1900/01/01 and 2099/12/31.|`validdate 20010315`|date, okdate
[validzip](#Content/UserFunctions/validzip)|Miscellaneous|Tests for ZIP code and state consistency.|`validzip ZIP STATE`|ZIP, validate, postal, state
[vlookup](#Content/UserFunctions/vlookup)|Miscellaneous|Searches for a value in one column of a table, then returns a value in the same row from another column.|`'DivScore' vlookup 1.5 'EUS' 'DIVSCORE' `|search, find, retrieve, VLOOKUP, vertical
[wa](#Content/UserFunctions/wa)|Summary|Weighted average of a field or expression.|`wa RATE CURBAL`|negative, negative weight, weighted, average, mean, balance, SUMPRODUCT, statistical
[wadate](#Content/UserFunctions/wadate)|Summary, Date|Calculate a weighted average date.|`wadate MATDATE CURBAL  `|weighted, average, date, balance, mean, maturity
[wal](#Content/UserFunctions/wal)|Financial|Calculates the weighted average life of a fixed-rate mortgage or bond.|`wal 9.5 360 `|weighted, average, life, mortgage, bond
[weekday](#Content/UserFunctions/weekday)|Date|Return a number identifying the day of the week.|`weekday 20000331  `|date, day, week, WEEKDAY, calendar
[weekdayname](#Content/UserFunctions/weekdayname)|Date|Return the day name.|`weekdayname 20210601`|Date
[word](#Content/UserFunctions/word)|Text|Extract a word or string from a character field.|`word ADDRESS ',' N `|extract, parse, token, split
[wordcount](#Content/UserFunctions/wordcount)|Text|Count the number of words in a text field.|`wordcount ADDRESS `|count, words, tokens, parse
[wordsearch](#Content/UserFunctions/wordsearch)|Text|Search for occurrences of any of the words in any of the items of the right argument. Case is ignored.|`NAME wordsearch 'Adam Smith,Gram Parsons' `|find, search, contains, match, words
[xirr](#Content/UserFunctions/xirr)|Financial|Calculate the internal rate of return for a series of cash flows with dates.|` 20080101 20080301 20081030 20090215 20090401`|internal, rate, XIRR, cashflow
[xwal](#Content/UserFunctions/xwal)|Financial|Calculate the weighted average life of a fixed-rate mortgage or bond.|`wal 9.5 360 `|weighted, average, life, mortgage, bond, dates
[year](#Content/UserFunctions/year)|Date|Return the year from a date.|`year 20010314`|date, extract, YEAR, calendar
[yearmonth](#Content/UserFunctions/yearmonth)|Date|Return the year and month (as a six digit integer) from a date|`yearmonth ORIGDATE`|date, YYYYMM, convert
[yesno](#Content/UserFunctions/yesno)|Miscellaneous|Convert a boolean field of 1s and 0s to 'Y's and 'N's.|`yesno MATCH  `|
[yield](#Content/UserFunctions/yield)|Financial|Calculate yield at the loan level.|`yield 107.88 6 9.5 360`|bond, security, YIELD, price
[ymd](#Content/UserFunctions/ymd)|Date|Extract the year, month, or day from a date, or combine year, month, and day into a single date field.|`1 ymd ORIGDATE`|date, parse, extract, convert
[zdrop](#Content/UserFunctions/zdrop)|Text|Replace leading zeros with blanks.|`zdrop LOANID`|zfill
[zfill](#Content/UserFunctions/zfill)|Text|Zero fill text fields by replacing all blanks with 0's.|`zfill LOANID`|zdrop
[zipdistance](#Content/UserFunctions/zipdistance)|Miscellaneous|Find ZIP codes (in this file) within a distance of this ZIP code.|`zipdistance ZIP 5 20`|distance, proximity
[ziplookup](#Content/UserFunctions/ziplookup)|Miscellaneous|Look up details about a ZIP code.|`ziplookup ZIPFIELD 'POPULATION'`|ZIP, code, lookup, postal, state, POPULATION, HOUSEHOLDSPERZIPCODE, WHITEPOPULATION, BLACKPOPULATION, HISPANICPOPULATION, ASIANPOPULATION, HAWAIIANPOPULATION, INDIANPOPULATION, OTHERPOPULATION, MALEPOPULATION, FEMALEPOPULATION, PERSONSPERHOUSEHOLD, AVERAGEHOUSEVALUE, INCOMEPERHOUSEHOLD, LATITUDE, LONGITUDE, ELEVATION, STATE, STATEFULLNAME, AREACODE, CITY, CITYALIASNAME, COUNTY, COUNTYFIPS, STATEFIPS, TIMEZONE, DAYLIGHTSAVING, MSA, PMSA, CSA, CBSA, CBSADIV, CBSATYPE, CBSANAME, MSANAME, PMSANAME, REGION, DIVISION, CSANAME, STATEANSI, COUNTYANSI, STATECOFIPS, MULTICOUNTY
