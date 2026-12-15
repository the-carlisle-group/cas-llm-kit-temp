
# CAS Expression Language Guide for LLMs

## PURPOSE
This guide enables Large Language Models (LLMs) to generate syntactically correct CAS (Collateral Analysis System) expressions. CAS uses a **function-based syntax** (not mathematical operators) for all operations.

---

## SYNTAX GRAMMAR (FORMAL DEFINITION)

### Core Syntax Patterns
```ebnf
Expression       ::= SelectionExpr | SummaryExpr | RecordExpr

SelectionExpr    ::= BooleanExpr | "(" BooleanExpr ")"

SummaryExpr      ::= SimpleAggExpr
                   | WeightedAggExpr
                   | TopBottomExpr
                   | AcrossExpr
                   | RecAggExpr
                   | GrandExpr

SimpleAggExpr    ::= AggFunction Field [ "(" SelectionExpr ")" ]

WeightedAggExpr  ::= ("wa" | "nzwa") Field Field [ "(" SelectionExpr ")" ]

TopBottomExpr    ::= NumValue ("top" | "bottom") NumValue Field [Field] [ "(" SelectionExpr ")" ]

AcrossExpr       ::= AggFunction "across" Field Field { Field }

RecAggExpr       ::= "(" Field "rec" AggFunction ")" Field [ "(" SelectionExpr ")" ]
                   | "rectotal" Field Field
                   | "recmax" Field Field
                   | "recmin" Field Field

GrandExpr        ::= [ "(" SelectionExpr ")" ] "grand" "'" SummaryExprString "'"

RecordExpr       ::= ArithExpr
                   | StringExpr
                   | DateExpr
                   | LookupExpr
                   | MapExpr
                   | ConditionalExpr
                   | ValidationExpr

BooleanExpr      ::= ComparisonExpr
                   | LogicalExpr
                   | TestExpr
                   | "not" BooleanExpr
                   | "not" "(" BooleanExpr ")"
                   | "(" BooleanExpr ")"

ComparisonExpr   ::= Operand RelationalOp Operand
                   | Operand "in" TextList
                   | Operand "in" NumList
                   | Field StringSearchOp TextValue

LogicalExpr      ::= BooleanExpr "and" BooleanExpr
                   | BooleanExpr "or" BooleanExpr

TestExpr         ::= TestFunction Field [Field]

ArithExpr        ::= Operand ArithOp Operand
                   | [NumValue] RoundFunction Field
                   | "abs" Field

StringExpr       ::= NumValue ("take" | "takeright") Field
                   | Field "cat" (Field | TextValue)
                   | ("uppercase" | "lowercase" | "ljust" | "makenum") Field
                   | ("length" | "blank") Field

DateExpr         ::= Field DateOp (NumValue | Field)
                   | DateFunction Field
                   | "today"

LookupExpr       ::= "ziplookup" Field "'" LookupFieldName "'"

MapExpr          ::= Field "map" "'" MappingString "'"

ValidationExpr   ::= "okstate" Field
                   | "okdate" Field
                   | "validzip" Field Field

ConditionalExpr  ::= "if" BooleanExpr "(" Operand ")" "(" Operand ")"
                   | "if" "(" BooleanExpr ")" "(" Operand ")" "(" Operand ")"

Operand          ::= Field
                   | NumValue
                   | TextValue
                   | ArithExpr
                   | StringExpr
                   | DateExpr
                   | LookupExpr
                   | "(" SummaryExpr ")"
                   | "(" RecordExpr ")"

Field            ::= UPPERCASE_IDENTIFIER
Function         ::= lowercase_identifier
RelationalOp     ::= "gt" | "ge" | "lt" | "le" | "eq" | "ne"
ArithOp          ::= "plus" | "minus" | "times" | "div" | "power" | "max" | "min"
LogicalOp        ::= "and" | "or" | "not"
DateOp           ::= "mdiff" | "mplus" | "mminus"
DateFunction     ::= "eom" | "ddrop" | "dtoq"
RoundFunction    ::= "round" | "ceiling" | "floor" | "roundup" | "rounddown"
StringSearchOp   ::= "ss" | "element"
TestFunction     ::= "blank" | "dupes" | "firstoccur"
AggFunction      ::= "count" | "total" | "sum" | "avg" | "high" | "low" | "pct"
                   | "unique" | "uniquevals" | "percent" | "percentdown"
                   | "percentbybalance" | "percentbycount" | "cumulative"
TextList         ::= "'" TextValue { "," TextValue } "'"
NumList          ::= NumValue { " " NumValue }
TextValue        ::= [^']+
NumValue         ::= [-]?[0-9]+[.]?[0-9]*
MappingString    ::= FromValues "/" ToValue { ";" FromValues "/" ToValue }
FromValues       ::= Value { "," Value }
SummaryExprString ::= <any summary expression with doubled quotes for nested quotes>
LookupFieldName  ::= UPPERCASE_IDENTIFIER
```

### Function Argument Pattern
```
(LeftArg) functionName RightArg

Where:
  LeftArg  = Optional parameter that modifies behavior (precision, count, flags)
  Function = Always lowercase
  RightArg = Primary data (field or value)

Examples:
  .01 round BALANCE          (precision=.01, function=round, field=BALANCE)
  3 takeright ZIP            (count=3, function=takeright, field=ZIP)
  5 dupes LOANID             (minOccur=5, function=dupes, field=LOANID)
```

---

## FORBIDDEN PATTERNS (NEVER GENERATE)

```regex
Mathematical Symbols (FORBIDDEN):
[><=!&|]+                    ❌ No >, <, =, >=, <=, !=, &&, ||
\b(AND|OR|NOT)\b             ❌ No uppercase logical operators
"[^"]+"                      ❌ No double quotes for strings
FIELD\s*\(\s*'[^']+'\s*\)    ❌ No parentheses around in-list: FIELD('A','B')
\b[a-z]+\s+(gt|eq|in)\b      ❌ No lowercase field names
\b(GT|EQ|IN|TOTAL)\s+\b      ❌ No uppercase function names
```

---

## REQUIRED PATTERNS (ALWAYS GENERATE)

```regex
Correct Patterns:
\b[A-Z][A-Z0-9_]*\b\s+(gt|ge|lt|le|eq|ne)\s+   ✅ Field relationalOp value
\b[A-Z][A-Z0-9_]*\b\s+in\s+'[^']+(?:,[^']+)*'  ✅ Field in 'a,b,c'
\b(and|or|not)\b                                ✅ Lowercase logical operators
'[^']*'                                         ✅ Single quotes only
\b(total|count|avg|wa|nzwa)\s+[A-Z]            ✅ lowercase function FIELD
```

---

## FUNCTION CATALOG (QUICK REFERENCE)

### Pattern: FIELD relationalOp VALUE
```
gt    ✅ AMOUNT gt 1000              ❌ AMOUNT > 1000
ge    ✅ SCORE ge 500                ❌ SCORE >= 500
lt    ✅ RATIO lt 80                 ❌ RATIO < 80
le    ✅ DAYS le 30                  ❌ DAYS <= 30
eq    ✅ STATUS eq 'ACTIVE'          ❌ STATUS = 'ACTIVE'
ne    ✅ TYPE ne 'CLOSED'            ❌ TYPE != 'CLOSED'
```

### Pattern: FIELD in LIST
```
Text:    ✅ REGION in 'EAST,WEST'           ❌ REGION in ('EAST','WEST')
Numeric: ✅ TERM in 12 24 36                ❌ TERM in '12,24,36'
Single:  ✅ STATUS in 'ACTIVE'              ❌ STATUS in ('ACTIVE')
```

### Pattern: EXPR logicalOp EXPR
```
and   ✅ (AMOUNT gt 1000) and (STATUS eq 'ACTIVE')    ❌ AMOUNT > 1000 && STATUS = 'ACTIVE'
or    ✅ (SCORE ge 700) or (RATIO le 50)              ❌ SCORE >= 700 || RATIO <= 50
not   ✅ not (REGION in 'NORTH,SOUTH')                ❌ !(REGION in 'NORTH,SOUTH')
```

### Pattern: (LeftArg) function RightArg
```
round     ✅ .01 round BALANCE              ❌ round(BALANCE, .01)
take      ✅ 5 take NAME                    ❌ take(5, NAME)
takeright ✅ 3 takeright ZIP                ❌ ZIP.takeright(3)
dupes     ✅ 5 dupes LOANID                 ❌ dupes(LOANID, 5)
top       ✅ 1 top 3 STATE BALANCE          ❌ top(3, STATE, BALANCE)
```

### Pattern: Field arithmeticOp Value
```
plus   ✅ PRICE plus TAX                    ❌ PRICE + TAX
minus  ✅ REVENUE minus COST                ❌ REVENUE - COST
times  ✅ QUANTITY times PRICE              ❌ QUANTITY * PRICE
div    ✅ TOTAL div COUNT                   ❌ TOTAL / COUNT
power  ✅ BASE power EXPONENT               ❌ BASE ^ EXPONENT
```

### Pattern: summaryFunction Field (Selection)
```
count  ✅ count ID                          ❌ COUNT(ID)
total  ✅ total BALANCE                     ❌ SUM(BALANCE)
avg    ✅ avg AMOUNT                        ❌ AVG(AMOUNT)
wa     ✅ wa RATE BALANCE                   ❌ WAVG(RATE, BALANCE)
high   ✅ high SCORE                        ❌ MAX(SCORE)
low    ✅ low RATIO                         ❌ MIN(RATIO)
pct    ✅ pct BALANCE (STATUS eq 'ACTIVE') ❌ PERCENT(BALANCE WHERE STATUS='ACTIVE')

Optional Selection Criteria (like SUMIF):
total BALANCE (STATE eq 'CA')              Total balance for California only
avg RATE (PROPTYPE in 'SF,SFD')            Average rate for single family only
count ID (BALANCE gt 0)                    Count records with positive balance

Note: Selection criteria is enclosed in parentheses and applies filter before aggregation
```

### Pattern: if (condition)(trueValue)(falseValue)
```
✅ if (SCORE ge 500)('APPROVED')('DENIED')
✅ if (BALANCE eq 0)(0)(BALANCE)
✅ if (REGION in 'EAST,WEST')(1)(0)
❌ if SCORE >= 500 then 'APPROVED' else 'DENIED'
❌ SCORE >= 500 ? 'APPROVED' : 'DENIED'
```

---

## COMMON EXPRESSION TEMPLATES

### Selection Statements (Boolean)
```
Single condition:
  FIELD gt VALUE
  FIELD in 'VALUE1,VALUE2,VALUE3'
  blank FIELD
  not (FIELD eq VALUE)

Multiple conditions:
  (FIELD1 gt VALUE) and (FIELD2 eq VALUE)
  (FIELD1 eq VALUE) or (FIELD2 eq VALUE)
  (COND1) and (COND2) and (COND3)

Complex:
  (FIELD1 in 'A,B,C') and ((FIELD2 gt 100) or (FIELD3 eq 0))
  not ((FIELD1 eq 'X') and (FIELD2 lt 50))
  (count ID (TYPE eq 'SPECIAL')) gt 0
```

### Summary Expressions
```
Simple aggregation:
  count FIELD
  total FIELD
  avg FIELD
  wa FIELD WEIGHT

With condition:
  total FIELD (CONDITION)
  count FIELD (FIELD2 eq VALUE)
  wa FIELD WEIGHT (FIELD3 gt VALUE)

Specialized:
  unique FIELD
  uniquevals FIELD
  1 top 5 CATEGORY AMOUNT
  pct FIELD (CONDITION)
```

### Record Level Calculations
```
Arithmetic:
  FIELD1 plus FIELD2
  VALUE1 times VALUE2
  FIELD div CONSTANT

With precision:
  .01 round AMOUNT
  .125 round RATE

String operations:
  5 take TEXT
  3 takeright ZIP
  TEXT1 cat TEXT2

Conditional:
  if (CONDITION)(VALUE1)(VALUE2)
  if (FIELD eq 0)(DEFAULT)(FIELD)

Lookups:
  ziplookup ZIP 'POPULATION'
  FIELD map 'A/X;B/Y'

Group aggregations:
  rectotal BALANCE ACCOUNTID
  (ACCOUNTID rec total) BALANCE
  total across FIELD1 FIELD2 FIELD3
```

---

## CRITICAL RULES

### Rule 1: Use Function Names, NEVER Mathematical Symbols
CAS expressions use **lowercase function names**, not symbols like `>`, `<`, `=`, `≥`, `≤`, `≠`.

### Rule 2: Fields Are Always UPPERCASE
All field names in CAS are UPPERCASE (e.g., `AMOUNT`, `STATUS`, `CATEGORY`, `VALUE`)

### Rule 3: Functions Are Always lowercase
All function names are lowercase (e.g., `gt`, `eq`, `in`, `total`, `avg`)

### Rule 4: Evaluation Order - Left and Right Arguments
CAS functions take a left argument and/or a right argument, and expressions are evaluated **right to left** with **no operator precedence**:
- **Left arguments** come BEFORE the function name (optional parameters, modifiers)
- **Right arguments** come AFTER the function name (primary data)
- A function's right argument is the entire expression to its right, up to a closing parenthesis
- Use parentheses to control grouping, e.g. `(A plus B) times C`; without them `A plus B times C` means `A plus (B times C)`
- Pattern: `(LeftArg) functionName RightArg`
- Examples:
  - `3 takeright ZIPCODE` (take 3 chars from right side)
  - `.01 round BALANCE` (round to .01 precision)
  - `5 dupes LOANID` (flag items appearing 5+ times)
  - `(ACCOUNTID rec total) BALANCE` (group total by account)

**Always check JSON function definitions for leftArgs vs rightArgs to determine correct syntax.**

---

## COMPARISON OPERATORS (RELATIONAL FUNCTIONS)

### CAS vs Other Languages - Quick Reference

| Operation | CAS | SQL | Python | Excel | JavaScript | R |
--|--|--|--|--|--|--
| Greater than | `gt` | `>` | `>` | `>` | `>` | `>` |
| Greater or equal | `ge` | `>=` | `>=` | `>=` | `>=` | `>=` |
| Less than | `lt` | `<` | `<` | `<` | `<` | `<` |
| Less or equal | `le` | `<=` | `<=` | `<=` | `<=` | `<=` |
| Equal | `eq` | `=` | `==` | `=` | `===` | `==` |
| Not equal | `ne` | `<>` or `!=` | `!=` | `<>` | `!==` | `!=` |
| In list | `in` | `IN` | `in` | n/a | `includes()` | `%in%` |
| And | `and` | `AND` | `and` | `AND()` | `&&` | `&` |
| Or | `or` | `OR` | `or` | `OR()` | `\|\|` | `\|` |
| Not | `not` | `NOT` | `not` | `NOT()` | `!` | `!` |

### Complete Function Reference

| ❌ NEVER USE | ✅ ALWAYS USE | Description | Example |
--|--|--|--
| `>` | `gt` | Greater than | `AMOUNT gt 1000` |
| `>=` or `≥` | `ge` | Greater than or equal | `SCORE ge 500` |
| `<` | `lt` | Less than | `RATIO lt 80` |
| `<=` or `≤` | `le` | Less than or equal | `DAYS le 30` |
| `=` or `==` | `eq` | Equal to | `STATUS eq 'ACTIVE'` |
| `!=` or `≠` or `<>` | `ne` | Not equal to | `TYPE ne 'CLOSED'` |
| `in ()` or `∈` | `in` | In list | `REGION in 'EAST,WEST,CENTRAL'` |

### Detailed Function Specifications

#### gt (Greater Than)
```
Syntax: NumField1 gt NumField2
Type: Relational
Result: Boolean (1 if true, 0 if false)

Examples:
AMOUNT gt 1000
PRICE gt COST
BALANCE gt 0
SCORE gt 500
```

#### ge (Greater Than or Equal)
```
Syntax: NumField1 ge NumField2
Type: Relational
Result: Boolean

Examples:
VALUE ge 100
SCORE ge 500
QUANTITY ge 10
BALANCE ge 50000
```

#### lt (Less Than)
```
Syntax: NumField1 lt NumField2
Type: Relational
Result: Boolean

Examples:
PRICE lt 999.99
DISCOUNT lt LISTPRICE
DAYS lt 90
RATIO lt 50
```

#### le (Less Than or Equal)
```
Syntax: NumField1 le NumField2
Type: Relational
Result: Boolean

Examples:
AMOUNT le 5000
RATIO le 100
DAYS le 30
TERM le 360
```

#### eq (Equal To)
```
Syntax: LeftInput eq RightInput
Type: Relational
Result: Boolean
Accepts: Text, Date, Numeric, Boolean

Examples:
PRICE eq COST
TERM eq 12
STATUS eq 'ACTIVE'
ID eq '1000045'
CATEGORY eq 'A'
```

#### ne (Not Equal To)
```
Syntax: LeftInput ne RightInput
Type: Relational
Result: Boolean
Accepts: Text, Numeric

Examples:
NEWVALUE ne OLDVALUE
TERM ne 12
STATUS ne 'CLOSED'
ID ne '1000045'
TYPE ne 'INACTIVE'
```

#### in (In List)
```
Syntax: FIELD in 'value1,value2,value3'
Type: Relational
Result: Boolean
Note: Case sensitive, values comma-separated inside quotes

Examples (Text):
REGION in 'EAST,WEST,CENTRAL'
STATUS in 'ACTIVE,PENDING'
CATEGORY in 'A,B,C'

Examples (Numeric):
TERM in 12,24,36
QUANTITY in 100,250,500

Examples (Single Value):
ID in '1000032'
STATUS in 'ACTIVE'
```

**⚠️ CRITICAL SYNTAX RULES FOR `in`:**
- Text values: Use single quotes with comma-separated values
  - ✅ `REGION in 'EAST,WEST,CENTRAL'`
  - ❌ `REGION in ('EAST','WEST','CENTRAL')` (wrong - no parentheses)
  - ❌ `REGION in (EAST WEST CENTRAL)` (wrong - no parentheses, no quotes)
  - ❌ `REGION in 'EAST' 'WEST' 'CENTRAL'` (wrong - separate strings)
- Numeric values: Space-separated, no quotes
  - ✅ `TERM in 12 24 36`
  - ❌ `TERM in '12,24,36'` (wrong for numbers)

---

## LOGICAL OPERATORS

### and (Logical AND)
```
Syntax: BoolLeft and BoolRight
Type: Logical
Result: Boolean (1 if both true, 0 otherwise)

Examples:
(AMOUNT gt 1000) and (STATUS eq 'ACTIVE')
(REGION in 'EAST,WEST') and (BALANCE gt 50000) and (FLAG eq 1)
(BALANCE gt 0) and (SCORE ge 500)
VALUE gt 100 and VALUE lt 1000
```

### or (Logical OR)
```
Syntax: BoolExpr1 or BoolExpr2
Type: Logical
Result: Boolean (1 if either or both true, 0 otherwise)

Examples:
(AMOUNT gt 5000) or (PRIORITY eq 'HIGH')
(REGION eq 'EAST') or (REGION eq 'WEST')
(DAYS eq 0) or (STATUS in 'PENDING')
```

### not (Logical NOT)
```
Syntax: not SelectionStatement
Type: Relational
Result: Boolean (reverses True/False)

Examples:
not REGION in 'NORTH,SOUTH'
not (CATEGORY in 'X,Y,Z')
not (AMOUNT gt 10000)
not blank CUSTOMERNAME
```

---

## THREE TYPES OF CAS EXPRESSIONS

### 1. Selection Statements (Boolean Expressions)
**Purpose**: Filter records - returns True (1) or False (0) for each record
**Used in**: Selection Criteria, Partitions, Edit Sets, WHERE clauses

```
Examples:
AMOUNT gt 1000
REGION in 'EAST,WEST,CENTRAL'
BALANCE gt 0
(RATIO gt 50) and (SCORE ge 500)
not (STATUS eq 'CLOSED')
```

### 2. Summary Expressions
**Purpose**: Aggregate data into one result
**Used in**: Reports, Column Stats, Summary Stats

```
Common Summary Functions:
count ID                        Count records
total AMOUNT                    Sum values
wa VALUE WEIGHT                 Weighted average
nzwa VALUE WEIGHT              Non-zero weighted average
avg AMOUNT                      Average
high SCORE                      Maximum
low SCORE                       Minimum
pct AMOUNT (RATIO gt 50)       Row percent: what percent of the balance in this row is in the selection

Combined with Selection:
total AMOUNT (STATUS eq 'ACTIVE')
count ID (REGION in 'EAST,WEST')
wa VALUE WEIGHT (SCORE ge 500)
```

### 3. Record Level Expressions
**Purpose**: Calculate new value for every record
**Used in**: Calculation Sets, computed fields

```
Examples:
.01 round VALUE                 Round VALUE to nearest 0.01
PRICE plus TAX                 Add fields
QUANTITY times PRICE           Multiply fields
if (DISCOUNT gt 0)('SALE')('REGULAR') Conditional

With Selection:
if (SCORE ge 500)('APPROVED')('DENIED')
if (REGION in 'EAST,WEST')(1)(0)
```

---

## COMMON PATTERNS AND IDIOMS

### Numeric Ranges
```
Between two values:
VALUE gt 100 and VALUE lt 1000
SCORE ge 300 and SCORE le 850

Using range functions:
VALUE between 100 1000
VALUE rcc 100 1000              Range closed/closed (inclusive both)
```

### Multiple Conditions
```
Complex AND:
(AMOUNT gt 10000) and (SCORE ge 500) and (RATIO le 80)

Complex OR:
(REGION eq 'EAST') or (REGION eq 'WEST') or (REGION eq 'CENTRAL')

Better with 'in':
REGION in 'EAST,WEST,CENTRAL'

Mixed:
(REGION in 'EAST,WEST') and (AMOUNT gt 10000) and ((SCORE ge 500) or (RATIO le 80))
```

### Text Comparisons
```
Exact match:
STATUS eq 'ACTIVE'
CATEGORY eq 'A'
TYPE eq 'STANDARD'

List membership:
REGION in 'EAST,WEST,CENTRAL,SOUTH'
CATEGORY in 'A,B,C'

Not equal:
STATUS ne 'CLOSED'
REGION ne 'EXCLUDED'

Exclusion:
not (CATEGORY in 'X,Y,Z')
```

### Date Comparisons
```
ENDDATE lt today
STARTDATE ge '2020-01-01'
PROCESSDATE eq REPORTDATE
```

### Missing Data / Null Handling

**IMPORTANT: CAS does not have NULL types.**

During data import, all null/NULL values are automatically converted:
- **Numeric fields**: `null` → `0` (or override with custom value like -9999)
- **Text fields**: `null` → `''` (blank/empty string)
- **Date fields**: `null` → `0` (invalid date)

This conversion happens at import time and can be customized in import settings to distinguish nulls from actual values.

#### Checking for Missing/Blank Values

Use `blank` for Text fields. It returns 1 for empty text or all spaces and 0 otherwise. Test numeric zero separately:

```
blank CUSTOMERNAME              Text is empty or all spaces
not blank CUSTOMERNAME          Text contains a non-space character
CURBAL eq 0                     Numeric balance is zero
```

#### Comparison with Other Languages

| Language | Null Representation | Check for Null | CAS Equivalent |
--|--|--|--
| SQL | `NULL` | `IS NULL` / `IS NOT NULL` | `blank` / `not blank` |
| Python | `None` | `is None` / `pd.isna()` | `blank` |
| R | `NA` | `is.na()` | `blank` |
| Excel | Empty cell | `ISBLANK()` | `blank` |
| JavaScript | `null` / `undefined` | `== null` | `blank` |

#### Practical Implications

**No need for COALESCE/ISNULL:**
```
SQL:     COALESCE(INCOME, 0)
CAS:     INCOME                    Already 0 if imported as null
```

**Empty text checks:**
```
SQL:     WHERE NAME IS NOT NULL AND NAME != ''
CAS:     not blank NAME                           Selection expression
```

**Numeric calculations:**
```
SQL:     COALESCE(AMT1, 0) + COALESCE(AMT2, 0)
CAS:     AMT1 plus AMT2                           Nulls already converted to 0
```

#### Best Practices

1. **Use `blank` for Text fields** to check for empty strings
2. **For Numeric fields**, import settings allow overriding the default 0 conversion (e.g., use -9999 to distinguish nulls from actual zeros)
3. **Date validation**: Use `invaliddate` function rather than checking for 0
4. **Import settings**: Configure null conversion values during import to preserve distinction between missing data and actual values when needed

---

## ARITHMETIC FUNCTIONS

### CAS vs Other Languages - Arithmetic Operations

| Operation | CAS | SQL | Python | Excel | JavaScript | R |
--|--|--|--|--|--|--
| Addition | `plus` | `+` | `+` | `+` | `+` | `+` |
| Subtraction | `minus` | `-` | `-` | `-` | `-` | `-` |
| Multiplication | `times` | `*` | `*` | `*` | `*` | `*` |
| Division | `div` | `/` | `/` | `/` | `/` | `/` |
| Power | `power` | `POWER()` | `**` | `^` or `POWER()` | `**` | `^` |
| Maximum | `max` | `GREATEST()` | `max()` | `MAX()` | `Math.max()` | `max()` |
| Minimum | `min` | `LEAST()` | `min()` | `MIN()` | `Math.min()` | `min()` |
| Round | `round` | `ROUND()` | `round()` | `ROUND()` | `Math.round()` | `round()` |
| Absolute | `abs` | `ABS()` | `abs()` | `ABS()` | `Math.abs()` | `abs()` | `\ |

### CAS Arithmetic Syntax

```
Function | Syntax Pattern       | Example
---------|----------------------|-------------------------
plus     | X plus Y             | VALUE1 plus VALUE2
minus    | X minus Y            | TOTAL minus DISCOUNT
times    | X times Y            | QUANTITY times PRICE
div      | X div Y              | AMOUNT div COUNT
power    | X power Y            | BASE power EXPONENT
max      | X max Y              | VALUE1 max VALUE2
min      | X min Y              | VALUE1 min VALUE2
abs      | abs X                | abs DIFFERENCE
round    | (Precision) round X  | .01 round BALANCE
```

### Rounding Functions
```
Function     | Syntax Pattern              | Example
-------------|-----------------------------|--------------------------
round        | (Precision) round Value     | .01 round VALUE
ceiling      | Precision ceiling Value     | .5 ceiling VALUE
roundup      | roundup Value               | roundup VALUE
floor        | floor Value                 | floor VALUE
rounddown    | rounddown Value             | rounddown VALUE

Examples:
.01 round 123.456          Returns 123.46 (round to nearest penny)
.125 round 5.2             Returns 5.25 (round to nearest 0.125)
round VALUE                Rounds to nearest integer (precision=1, default)
```

**Note**: While arithmetic uses function names, they're less commonly needed in selection statements.

---

## STRING/TEXT FUNCTIONS

### CAS vs Other Languages - String Operations

| Operation | CAS | SQL | Python | Excel | R |
--|--|--|--|--|--
| Is blank/empty | `blank` | `IS NULL` or `= ''` | `== ''` or `.isna()` | `ISBLANK()` | `is.na()` |
| Uppercase | `uppercase` | `UPPER()` | `.upper()` | `UPPER()` | `toupper()` |
| Lowercase | `lowercase` | `LOWER()` | `.lower()` | `LOWER()` | `tolower()` |
| Concatenate | `cat` | `+` or `CONCAT()` | `+` | `&` | `paste()` |
| Length | `length` | `LEN()` | `len()` | `LEN()` | `nchar()` |
| Substring | `take`, `takeright` | `SUBSTRING()` | `[n:m]` | `MID()` | `substr()` |
| Search | `ss` | `LIKE` or `CHARINDEX()` | `in` or `.find()` | `SEARCH()` | `grepl()` |
| To number | `makenum` | `CAST()` | `int()` | `VALUE()` | `as.numeric()` |
| Trim left | `ljust` | `LTRIM()` | `.lstrip()` | `TRIM()` | `trimws()` |

### CAS String Function Syntax

```
Function     | Syntax Pattern           | Example
-------------|--------------------------|---------------------------
blank        | blank TextField          | blank CUSTOMERNAME
uppercase    | uppercase TextField      | uppercase NAME
lowercase    | lowercase TextField      | lowercase STATUS
cat          | Field1 cat Field2        | TERM cat ' months'
length       | length TextField         | length DESCRIPTION
takeright    | NumChar takeright Field  | 3 takeright CODE
take         | NumChar take Field       | 5 take DESCRIPTION
word         | word TextField Delim N   | word TEXT ' ' 5
ljust        | ljust TextField          | ljust TEXT
makenum      | makenum TextField        | makenum TEXTFIELD
```

### String Manipulation Examples
```
5 take 'ABCDEFGH'              Returns 'ABCDE' (first 5 chars)
3 takeright 'ABCDEFGH'         Returns 'FGH' (last 3 chars)
makenum '123'                  Returns 123 (text to number)
ljust '  ABC  '                Returns 'ABC  ' (left justified)
```

### String Search and Testing

#### ss (Search String)
```
Syntax: TextField ss 'searchtext'
Purpose: Check if substring exists within a text field
Result: Boolean (1 if found, 0 if not found)

Examples:
NAME ss 'INC'                  Check if 'INC' appears anywhere in NAME
DESCRIPTION ss 'PREMIUM'       Check if 'PREMIUM' appears in DESCRIPTION
ADDRESS ss 'MAIN'              Check if 'MAIN' appears in ADDRESS

Usage in Selection:
NAME ss 'CORP'                 Select records with 'CORP' in name
not (DESCRIPTION ss 'OLD')     Exclude records containing 'OLD'
```

#### element (Character Existence)
```
Syntax: TextField element 'characters'
Purpose: Check if any of the specified characters exist in field
Result: Boolean (1 if any character found, 0 if none found)

Examples:
PAYHIST element '345'          Check if PAYHIST contains 3, 4, or 5
CODE element 'XYZ'             Check if CODE contains X, Y, or Z

Note: Tests for individual character presence, not substring
```

#### Comparison: ss vs element vs in vs eq
```
DIFFERENCE:

ss - Substring search (partial match anywhere):
   NAME ss 'CORP'              Finds 'CORPORATION', 'CORP', 'INCORPORATED'

element - Character existence (any individual char):
   TEXT element 'ABC'          Finds if A, B, or C exist (not necessarily together)

in - List membership (exact match from list):
   STATUS in 'ACTIVE,PENDING'  Exact match to 'ACTIVE' or 'PENDING' only

eq - Exact equality (single value):
   STATUS eq 'ACTIVE'          Must exactly equal 'ACTIVE'

SELECTION EXAMPLES:
NAME ss 'BANK'                 Any name containing 'BANK' substring
STATUS in 'A,B,C'              Status is exactly A, B, or C
STATUS eq 'ACTIVE'             Status is exactly 'ACTIVE'
CODE element '123'             Code contains digit 1, 2, or 3
```

### Advanced Pattern Matching (Regular Expressions)

For complex text pattern matching beyond basic string functions, CAS provides regex functions using PCRE (Perl Compatible Regular Expressions) syntax.

**When to use simpler functions instead:**

*Text Comparison/Search:*
- Exact match: use `eq` (STATUS eq 'ACTIVE')
- List membership: use `in` (STATE in 'CA,NY,TX')
- Substring search: use `ss` (NAME ss 'CORP')
- Character presence: use `element` (CODE element '123')
- Empty/missing: use `blank` (blank FIELD)

*Format Validation:*
- Date validation: use `okdate` or `invaliddate` (okdate STARTDATE)
- State code validation: use `okstate` (okstate STATE)
- ZIP code validation: use `okzip` or `validzip` (validzip ZIP STATE)
- Phone validation: use `okphone` (okphone PHONE)
- ULI validation: use `ulivalidate` (ulivalidate ULI)
- Payment history: use `payhistvalidate` (payhistvalidate PAYHIST)

*Text Extraction:*
- Get first N characters: use `take` (5 take NAME)
- Get last N characters: use `takeright` (4 takeright ZIP)
- Extract word by position: use `word` (word TEXT ' ' 2)
- Count words: use `wordcount` (wordcount DESCRIPTION)
- Extract state from ZIP: use `ziplookup` (ziplookup ZIP 'STATE')

*Text Manipulation:*
- Change case: use `uppercase`, `lowercase`, `propercase`
- Remove whitespace: use `trim`, `ljust`, `rjust`
- Strip characters: use `bstrip`, `fstrip`
- Concatenate: use `cat` for two fields (FIRST cat LAST), or `catenate` for multiple (catenate FIRST ' ' LAST)
- Get length: use `length` (length NAME)
- Type conversion: use `makenum`, `maketext`, `makedate`, or `todate` (newer, handles multiple formats)

**When to use regex functions:**
- Pattern validation (email format, phone format, ZIP+4 format, custom formats)
- Extract parts from structured text (area code from phone, domain from email)
- Complex pattern matching (words starting with capital, dates embedded in text)
- Find/replace with patterns (remove non-digits, collapse multiple spaces)
- Position/length of pattern matches
- Count occurrences of patterns (count specific characters in payment history strings)
- Payment history analysis (count late payments, find patterns in PAYHIST fields like '0000X0' patterns)
- Extract specific sequences (find consecutive occurrences, isolated matches)
- Complex string cleaning (remove everything except specific patterns)
- Conditional extraction (get text matching multiple alternate patterns)

#### Regex Function Overview

| Function | Purpose | Returns | Example Use Case |
--|--|--|--
| regexmatch | Count matches | Numeric | Count late payments in PAYHIST field |
| regexsearch | Extract matches | Text (delimited) | Extract loan numbers, ULIs, or property IDs |
| regexreplace | Replace matches | Text | Mask SSNs for privacy, standardize loan numbers |
| regexindex | Find position | Numeric/Text (delimited) | Find position of first delinquency in payment history |
| regexlength | Match length | Numeric/Text (delimited) | Measure length of consecutive late payments |

#### Understanding the Limit Parameter

All regex functions accept an optional left argument to control results:

**regexmatch and regexreplace** (default 0 = all):
```
regexmatch FIELD 'pattern'      Count ALL occurrences (default)
regexreplace FIELD 'X' 'Y'      Replace ALL occurrences (default)
```

**regexsearch, regexindex, regexlength** (default 1 = first only):
```
regexsearch FIELD 'pattern'      Return FIRST match only (default)
0 regexsearch FIELD 'pattern'    Return ALL matches (pipe-delimited)
2 regexsearch FIELD 'pattern'    Return first 2 matches (pipe-delimited)
```

**When to include the left argument:**
- **Omit it** when using default behavior (most common)
- **Include 0** for regexsearch/regexindex/regexlength when you need ALL matches
- **Include N** for regexsearch/regexindex/regexlength when you need first N matches

#### Pattern Validation Examples

```
Email format check (returns 0 or 1):
regexmatch EMAIL '^\w+@\w+\.\w+$'

Phone format check (returns 0 or 1):
regexmatch PHONE '^\d{3}-\d{3}-\d{4}$'

ZIP code validation (5 or 5+4):
regexmatch ZIP '^\d{5}(-\d{4})?$'

Social Security Number format:
regexmatch SSN '^\d{3}-\d{2}-\d{4}$'

Payment history format (24 months, valid codes):
regexmatch PAYHIST '^[0-9CXYZ ]{24}$'

Usage in selection (flag invalid):
not (regexmatch EMAIL '^\w+@\w+\.\w+$')
```

#### Text Extraction Examples

```
Extract ALL SSN patterns from text:
0 regexsearch TEXT '\b\d{3}-\d{2}-\d{4}\b'    (0 = returns pipe-delimited list)

Extract first capitalized word:
regexsearch NAME '\b[A-Z][A-Za-z]+\b'           (default = first only)

Extract ALL numbers from text:
0 regexsearch DESCRIPTION '\d+'                  (0 = returns pipe-delimited list)

Extract email domain:
regexsearch EMAIL '@(\w+\.\w+)$'                (default = first only)

Extract area code from phone:
regexsearch PHONE '^\d{3}'                       (default = first only)
```

#### Text Replacement Examples

```
Remove all non-digits:
regexreplace PHONE '[^0-9]' ''

Collapse multiple spaces to single space:
regexreplace TEXT '\s+' ' '

Remove special characters:
regexreplace NAME '[^A-Za-z0-9 ]' ''

Mask SSN (show last 4 only):
regexreplace SSN '\d{3}-\d{2}-(\d{4})' '***-**-$1'

Replace multiple patterns:
regexreplace FIELD 'X+R' 'R'
```

#### Position and Length Examples

```
Find position of @ in email (first character is 1; no match returns 0):
regexindex EMAIL '@'

Find position of first digit:
regexindex TEXT '\d'

Get ALL word positions:
0 regexindex TEXT '\b\w+\b'           (positions separated by '|' by default; blank if none)

Get length of first word:
regexlength TEXT '\b\w+\b'             (default = first only)

Get ALL word lengths:
0 regexlength TEXT '\b\w+\b'          (0 = returns pipe-delimited list)
```

#### Practical Workflow Examples

**Data Validation:**
```
Flag records with invalid email format:
not (regexmatch EMAIL '^\w+@\w+\.\w+$')

Selection: only valid phone numbers:
regexmatch PHONE '^\d{3}-\d{3}-\d{4}$'
```

**Data Extraction:**
```
Extract area code as new field (Record Expression):
regexsearch PHONE '^\d{3}'

Extract domain from email (Record Expression):
regexsearch EMAIL '@(.+)$'
```

**Data Cleaning:**
```
Standardize phone to digits only (Record Expression):
regexreplace PHONE '[^0-9]' ''

Remove extra whitespace (Record Expression):
regexreplace TEXT '\s+' ' '
```

**Conditional Logic:**
```
Count occurrences of pattern:
regexmatch DESCRIPTION 'premium|deluxe|elite'

Check if field contains any digit:
regexmatch CODE '\d'
```

**Payment History Analysis:**
```
Count late payments (X = 30 days late):
regexmatch PAYHIST 'X'

Count serious delinquencies (30, 60, 90+ days late):
regexmatch PAYHIST '[XYZ]'

Count all non-current payments:
regexmatch PAYHIST '[^0C ]'

Find records with recent late payments (first 6 positions):
regexsearch PAYHIST '^.{0,5}[XYZ]'

Count consecutive late payments:
regexmatch PAYHIST 'X{2,}'

Find severe patterns (60+ days or worse):
regexmatch PAYHIST '[YZ9]'

Extract first 12 months of payment history:
regexsearch PAYHIST '^.{12}'

Check for perfect payment history (only 0s and Cs):
regexmatch PAYHIST '^[0C]+$'

Selection: flag accounts with 3+ late payments:
(regexmatch PAYHIST '[XYZ]') ge 3
```

#### Common Regex Pattern Reference

```
Basic Patterns:
\d or [0-9]         Digit (0-9)
\w or [A-Za-z0-9_]  Word character (letter, digit, underscore)
\s                  Whitespace (space, tab, newline)
\D                  Non-digit
\W                  Non-word character
\S                  Non-whitespace
.                   Any character (except newline)

Anchors:
^                   Start of string
$                   End of string
\b                  Word boundary

Quantifiers:
+                   One or more
*                   Zero or more
?                   Zero or one (also: optional)
{n}                 Exactly n times
{n,}                n or more times
{n,m}               Between n and m times

Character Classes:
[abc]               Any of: a, b, or c
[^abc]              Not: a, b, or c
[a-z]               Any lowercase letter
[A-Z]               Any uppercase letter
[0-9]               Any digit

Grouping:
(pattern)           Capture group (for back-reference)
(?:pattern)         Non-capturing group
(a|b)               OR: match a or b

Special:
\                   Escape special character
```

#### Comparison with Other Languages

| Task | CAS | Python | JavaScript | SQL (Oracle) |
--|--|--|--|--
| Test match | `regexmatch FIELD 'pattern'` | `bool(re.search())` | `/pattern/.test()` | `REGEXP_LIKE()` |
| Count matches | `regexmatch FIELD 'pattern'` | `len(re.findall())` | `match(/g/).length` | N/A |
| Extract all | `0 regexsearch FIELD 'pattern'` | `re.findall()` | `.match(/g/)` | `REGEXP_SUBSTR()` |
| Extract first | `regexsearch FIELD 'pattern'` | `re.search().group()` | `.match()[0]` | `REGEXP_SUBSTR()` |
| Replace | `regexreplace FIELD 'pat' 'repl'` | `re.sub()` | `.replace(/pat/g, 'repl')` | `REGEXP_REPLACE()` |
| Find position | `regexindex FIELD 'pattern'` | `re.search().start()` | `.search()` | `REGEXP_INSTR()` |

#### Important Notes

1. **PCRE Syntax**: Uses Perl-compatible regular expressions (standard regex syntax)
2. **Performance**: For simple operations, prefer basic functions (`eq`, `in`, `ss`, `element`) over regex
3. **Case Sensitivity**: Regex is case-sensitive by default (use `(?i)` flag for case-insensitive matching)
4. **Escaping**: In CAS expressions, backslashes must be escaped: use `\\d` for digit pattern
5. **Return Type**:
   - `regexmatch` returns Numeric (count)
   - Other functions return Text (single value or pipe-delimited list)
6. **Delimiter**: Multiple results are pipe-delimited; use `word` function to parse if needed
7. **No Match**: Returns `0` (regexmatch) or `''` (empty text) when pattern not found

#### Decision Tree: Which Function to Use?

```
Need to search text?
├─ Exact match to one value? → Use eq
├─ Exact match to multiple values? → Use in
├─ Check if substring exists? → Use ss
├─ Check if any character exists? → Use element
├─ Complex pattern (email, phone, format)? → Use regexmatch
├─ Extract matching text? → Use regexsearch
├─ Replace pattern with text? → Use regexreplace
├─ Find where pattern is located? → Use regexindex
└─ Get length of matched pattern? → Use regexlength
```

---

## SUMMARY FUNCTIONS (Aggregations)

### CAS vs Other Languages - Aggregation Functions

| Operation | CAS | SQL | Python (pandas) | Excel | R (dplyr) |
--|--|--|--|--|--
| Count | `count` | `COUNT()` | `.count()` | `COUNT()` | `n()` |
| Sum/Total | `total` or `sum` | `SUM()` | `.sum()` | `SUM()` | `sum()` |
| Average | `avg` | `AVG()` | `.mean()` | `AVERAGE()` | `mean()` |
| Weighted Avg | `wa` | `SUM(a*b)/SUM(b)` | `.average(weights=)` | `SUMPRODUCT()/SUM()` | `weighted.mean()` |
| Maximum | `high` | `MAX()` | `.max()` | `MAX()` | `max()` |
| Minimum | `low` | `MIN()` | `.min()` | `MIN()` | `min()` |
| Count Distinct | `unique` | `COUNT(DISTINCT)` | `.nunique()` | n/a | `n_distinct()` |
| Standard Dev | `sdev` | `STDDEV()` | `.std()` | `STDEV()` | `sd()` |
| Variance | `variance` | `VARIANCE()` | `.var()` | `VAR()` | `var()` |

### CAS Summary Function Syntax

```
Function         | Syntax Pattern                       | Example
-----------------|--------------------------------------|-------------------------
count            | count Field (Selection)              | count ID
total            | total Field (Selection)              | total AMOUNT
sum              | sum Field (Selection)                | sum AMOUNT
avg              | avg Field (Selection)                | avg VALUE
wa               | wa Field WeightField (Selection)     | wa VALUE WEIGHT
nzwa             | nzwa Field WeightField (Selection)   | nzwa VALUE WEIGHT
high             | high Field (Selection)               | high SCORE
low              | low Field (Selection)                | low RATIO
pct              | pct Field (Selection)                | pct AMOUNT (STATUS eq 'ACTIVE')
percentacross    | percentacross Field (same as pct)    | percentacross AMOUNT
unique           | unique Field (Selection)             | unique CATEGORY
uniquevals       | (MaxCount) uniquevals Field (Sort) (Selection) | uniquevals STATUS
```

### Grouping Functions (Used in Column Stats)
```
Function           | Purpose                    | Example
-------------------|----------------------------|-------------------------
percent            | Percent of overall total   | percent BALANCE
percentc           | Cumulative percent down    | percentc BALANCE
percentdown        | Same as percent            | percentdown BALANCE
percentbybalance   | Percent by balance         | percentbybalance AMOUNT
percentbycount     | Percent by count           | percentbycount ID
cumulative         | Running total down         | cumulative BALANCE
```

**pct versus percent** (they give different numbers; do not swap them):
- `pct` is the row percentage: what percent of the balance in this row is delinquent is `pct BALANCE (DELQ ge 3)`.
- `percent` is the column percentage: what percent of the overall balance this row represents is `percent BALANCE`. With no selections the rows add up to 100.
- If a request says only "percent" or "share" and it is not clear which is meant, ask whether the user wants it within each row (`pct`) or as a share of the overall total (`percent`).

### Top/Bottom Functions
```
Function | Syntax Pattern                                  | Example
---------|-------------------------------------------------|-----------------------------
top      | ResultType top Count TextField (WeightField)   | 1 top 5 CATEGORY AMOUNT
bottom   | ResultType bottom Count TextField (WeightField)| 1 bottom 3 REGION BALANCE

ResultType values:
  1   = Percentage text: 'NY(20%),NJ(15%),CT(11%)'
  1.1 = Percentage text with 1 decimal: 'NY(20.1%),NJ(15.2%)'
  2   = Text only: 'NY,NJ,CT'
  3   = Numeric cumulative percentage: 46.234
  4   = Whole numbers only
  4.1 = Floating point numbers

Examples:
1 top 3 STATE BALANCE          Top 3 states by balance with percentages
2 top 5 ZIP                    Top 5 ZIPs as text list (count only, no weight)
```

### Record-Level Group Aggregations

These functions calculate summaries **for each record** based on grouping:

#### rectotal (Record Total)
```
Syntax: rectotal VALUEFIELD KEYFIELD
Purpose: Calculate total for all records with same key
Result: Each record gets the group total

Examples:
rectotal BALANCE ACCOUNTID     Each record shows total balance for that account
rectotal 1 LOANID              Each record shows count of records for that loan

Usage:
Create a field showing group totals on every record
Calculate percentage of group: BALANCE div rectotal BALANCE ACCOUNTID
```

#### recmax / recmin (Record Max/Min)
```
Syntax: recmax VALUEFIELD KEYFIELD
Purpose: Get max/min value for all records with same key

Examples:
recmax AMOUNT CUSTOMERID       Each record shows max amount for that customer
recmin DATE ACCOUNTID          Each record shows earliest date for that account
```

#### rec (Record-Level Summary Function)
```
Syntax: (GroupField rec SummaryFunction) RightArg (Selection)
   Or: (LeftArg) (GroupField rec SummaryFunction) RightArg (Selection)

Purpose: Apply any summary function at record level by group
Result: Each record gets the group summary

Note: The rec syntax is complex because of the right-to-left evaluation order:
  - GroupField and SummaryFunction are wrapped in parentheses
  - This creates a derived function that's applied to RightArg
  - Optional LeftArg comes before the parenthesized expression

IMPORTANT Restrictions:
- SummaryFunction must be a LITERAL function name (total, mode, uniquevals, etc.)
- Cannot use expressions or conditionals for the function name
- GroupField CAN be an expression: ((uppercase STATE) rec total) BALANCE
- RightArg CAN be an expression: (ACCOUNTID rec total) (FIELD1 plus FIELD2)

Examples:
(ACCOUNTID rec total) BALANCE        Group total for each account
(LOANID rec mode) STATUS             Most common status for each loan
(CUSTOMERID rec uniquevals) PRODUCT  List of products for each customer

Advanced with selection:
(ISSUER rec mode) RATING (PORTFOLIO in 'A')
  Returns most common rating by issuer for portfolio A

Note: For better performance with total/max/min, use:
  rectotal, recmax, recmin instead of rec
```

### across (Row-Wise Aggregation)
```
Syntax: SummaryFunction across FIELD1 FIELD2 (FIELD3...)
Purpose: Apply summary function ACROSS fields (horizontally) not down rows
Result: One value per record

Examples:
total across BALANCE1 BALANCE2 BALANCE3    Sum three balance fields per row
avg across SCORE1 SCORE2 SCORE3            Average three scores per row
high across VALUE1 VALUE2 VALUE3           Maximum of three values per row
sdev across FIELD1 FIELD2 FIELD3           Std dev across fields per row

IMPORTANT Restrictions:
- SummaryFunction must be a LITERAL function name (total, avg, etc.)
- Cannot use expressions or conditionals for the function name
- Field arguments CAN be expressions: avg across (FIELD1 plus 100) FIELD2 (FIELD3 times 2)

Usage:
Calculate row-wise statistics across multiple columns
Different from normal summaries which aggregate down a single column
Note: SummaryFunction is LEFT argument (comes before 'across')
```

### grand (Grand Total)
```
Syntax: (SelectionStatement) grand 'SummaryExpression'
Purpose: Calculate overall summary ignoring ALL grouping
Result: Single value for entire dataset
Used in: Frequency/table reports

IMPORTANT Restrictions:
- SummaryExpression must be a literal string constant - cannot be computed
- SelectionStatement (optional left arg) must be literal constant if provided
- Quotes inside the expression string must be DOUBLED

Examples:
grand 'total BALANCE'                      Overall total balance
grand 'avg AMOUNT'                         Overall average amount
grand 'count ID (STATUS eq ''ACTIVE'')'   Count of active records

With selection (optional left argument):
(PORTFOLIO eq 'A') grand 'total BALANCE'   Grand total for portfolio A only

CRITICAL SYNTAX NOTE:
Quotes inside grand expression must be DOUBLED:
  ✅ grand 'total BALANCE (STATUS eq ''ACTIVE'')'
  ❌ grand 'total BALANCE (STATUS eq 'ACTIVE')'   (Wrong - quotes not doubled)

Usage:
Calculate percentages of grand total
Show overall summary in grouped reports
```

---

## DATE FUNCTIONS

### CAS vs Other Languages - Date Operations

| Operation | CAS | SQL | Python | Excel | R |
--|--|--|--|--|--
| Months between | `mdiff` | `DATEDIFF(month,)` | `relativedelta` | `DATEDIF()` | `interval()` |
| Add months | `mplus` | `DATEADD(month,)` | `+ relativedelta` | `EDATE()` | `%m+%` |
| Subtract months | `mminus` | `DATEADD(month,-)` | `- relativedelta` | `EDATE(,-n)` | `%m-%` |
| End of month | `eom` | `EOMONTH()` | `+ MonthEnd(0)` | `EOMONTH()` | `ceiling_date()` |
| Drop day | `ddrop` | `DATEFROMPARTS(y,m,1)` | `.replace(day=1)` | `DATE(YEAR(),MONTH(),1)` | `floor_date()` |
| Current date | `today` | `GETDATE()` | `date.today()` | `TODAY()` | `Sys.Date()` |
| Date to quarter | `dtoq` | `DATEPART(quarter,)` | `.quarter` | `ROUNDUP(MONTH()/3)` | `quarter()` |

### CAS Date Function Syntax

```
Function | Syntax Pattern              | Example
---------|-----------------------------|--------------------------
mdiff    | Date1 mdiff Date2           | ENDDATE mdiff STARTDATE
mplus    | Date mplus Months           | STARTDATE mplus TERM
mminus   | Date mminus Months          | ENDDATE mminus 12
eom      | eom Date                    | eom PROCESSDATE
ddrop    | ddrop Date                  | ddrop TRANSACTIONDATE
today    | today                       | EXPIRYDATE lt today
dtoq     | dtoq Date                   | dtoq STARTDATE
```

### Date Calculation Examples
```
STARTDATE mplus 12             Add 12 months to STARTDATE
ENDDATE mminus 1               Subtract 1 month from ENDDATE
ASOFDATE mdiff STARTDATE       Calculate months between dates
eom PROCESSDATE                Last day of month
ddrop TRANSACTIONDATE          First day of month
```

---

## DOMAIN-SPECIFIC FUNCTIONS

Many CAS installations include domain-specific functions. Examples include:

### Financial Calculations
```
pmt RATE TERM PRINCIPAL        Calculate periodic payment
isfha BALANCE ZIP UNITS        Text: BL within the FHA limit, EL above it, or ERROR: followed by codes
fv RATE TERM PMT PRINCIPAL     Future value
rollbal ...                    Roll balance forward (domain-specific parameters)
```

### Range Functions
```
Function | Syntax Pattern          | Meaning
---------|-------------------------|---------------------------
between  | Value between Min Max   | Inclusive range [Min, Max]
rcc      | Value rcc Min Max       | Range closed-closed [Min, Max]
rco      | Value rco Min Max       | Range closed-open [Min, Max)
roc      | Value roc Min Max       | Range open-closed (Min, Max]
roo      | Value roo Min Max       | Range open-open (Min, Max)

Examples:
SCORE rcc 500 700              Equivalent to: (SCORE ge 500) and (SCORE le 700)
SCORE rco 500 700              Equivalent to: (SCORE ge 500) and (SCORE lt 700)
VALUE between 100 200          Equivalent to: (VALUE ge 100) and (VALUE le 200)
```

### Validation Functions
```
Function    | Syntax Pattern           | Example
------------|--------------------------|---------------------------
okstate     | okstate StateField       | okstate STATE
okdate      | okdate DateField         | okdate PROCESSDATE
validzip    | validzip Zip StateField  | validzip ZIP STATE

Usage in expressions:
not (okstate STATE)            Flag invalid state codes
not (validzip ZIP STATE)       Flag invalid zip/state combinations
not (okdate STARTDATE)         Flag invalid dates
```

### Geographic Lookup: ziplookup

**ziplookup** is a powerful function for retrieving demographic and geographic data based on ZIP codes.

```
Syntax: ziplookup ZipField 'LookupFieldName'
Purpose: Look up census and geographic data by ZIP code
Data Source: zip-codes.com (2020 Census data)

IMPORTANT Restrictions:
- ZipField CAN be an expression: ziplookup (substring ZIP 1 5) 'POPULATION'
- LookupFieldName must be a LITERAL constant - cannot be field or expression
- LookupFieldName must be one of the 44 available field names listed below

Available Lookup Fields (44 total):

DEMOGRAPHICS:
  POPULATION              Total population (2020 Census)
  HOUSEHOLDSPERZIPCODE    Number of households
  PERSONSPERHOUSEHOLD     Average persons per household
  WHITEPOPULATION         White/Caucasian population
  BLACKPOPULATION         Black/African American population
  HISPANICPOPULATION      Hispanic population
  ASIANPOPULATION         Asian population
  HAWAIIANPOPULATION      Hawaiian/Pacific Islander population
  INDIANPOPULATION        Native American/Alaska Native population
  OTHERPOPULATION         Other races population
  MALEPOPULATION          Male population
  FEMALEPOPULATION        Female population

ECONOMIC:
  AVERAGEHOUSEVALUE       Avg house value (ACS 2017-2021)
  INCOMEPERHOUSEHOLD      Avg household income (ACS 2017-2021)

GEOGRAPHIC:
  STATE                   2-letter state code (e.g., 'CA')
  STATEFULLNAME           Full state name (e.g., 'California')
  CITY                    USPS city name
  CITYALIASNAME           Alias city name if exists
  COUNTY                  County or parish name
  LATITUDE                Latitude coordinate (degrees)
  LONGITUDE               Longitude coordinate (degrees)
  ELEVATION               Average elevation
  AREACODE                Telephone area codes
  TIMEZONE                Hours past Greenwich (e.g., '-5')
  DAYLIGHTSAVING          Daylight savings flag

ADMINISTRATIVE:
  COUNTYFIPS              County FIPS code
  STATEFIPS               State FIPS code
  STATECOFIPS             Combined state+county FIPS
  STATEANSI               State ANSI code
  COUNTYANSI              County ANSI code
  MULTICOUNTY             Crosses county line? (Y/N)

STATISTICAL AREAS:
  REGION                  US Census region
  DIVISION                US Census division
  MSA                     Metropolitan Statistical Area (legacy)
  MSANAME                 MSA name
  PMSA                    Primary MSA (legacy)
  PMSANAME                Primary MSA name
  CSA                     Combined Statistical Area
  CSANAME                 CSA name
  CBSA                    Core Based Statistical Area
  CBSANAME                CBSA name
  CBSADIV                 CBSA division number
  CBSATYPE                'Metro' (>50K) or 'Micro' (10K-50K)

Examples:

Basic Lookups:
ziplookup ZIP 'POPULATION'           Get population for each ZIP
ziplookup ZIPCODE 'STATE'            Get state for each ZIP
ziplookup ZIP 'CITY'                 Get city name for each ZIP
ziplookup POSTALCODE 'COUNTY'        Get county name for each ZIP

Economic Analysis:
ziplookup ZIP 'AVERAGEHOUSEVALUE'    Get avg house value
ziplookup ZIP 'INCOMEPERHOUSEHOLD'   Get avg household income

Geographic Coordinates:
ziplookup ZIP 'LATITUDE'             Get latitude
ziplookup ZIP 'LONGITUDE'            Get longitude
ziplookup ZIP 'ELEVATION'            Get elevation
zipdistance ZIP 0 10                 Text: ZIP codes in this file over 0 and under 10 miles away, nearest first, separated by commas

Demographic Calculations:
ziplookup ZIP 'WHITEPOPULATION' div ziplookup ZIP 'POPULATION'
  Calculate white population percentage

Selection Criteria Using ziplookup:
ziplookup ZIP 'POPULATION' gt 50000           High population ZIPs
ziplookup ZIP 'INCOMEPERHOUSEHOLD' ge 100000  High income ZIPs
ziplookup ZIP 'STATE' in 'CA,NY,TX'           Specific states
ziplookup ZIP 'CBSATYPE' eq 'Metro'           Metro areas only

Validation:
ziplookup ZIP 'STATE' eq STATE                Verify ZIP matches state field
not (ziplookup ZIP 'STATE' eq STATE)          Flag mismatched ZIP/state
blank (ziplookup ZIP 'CITY')                  Flag invalid ZIPs
```

### Code Mapping: map

**map** remaps field values to new values using a mapping string.

```
Syntax: TextField map 'from1,from2/to;from3,from4/to2'
Purpose: Translate/remap codes to standardized values
Delimiters:
  / separates "from" codes and "to" code
  ; separates different mapping rules
  , separates multiple "from" codes that map to same "to" code

IMPORTANT Restrictions:
- TextField CAN be an expression: (uppercase STATE) map 'va/VA;md/MD'
- Mapping string must be a LITERAL constant - cannot be computed
- Only works on text fields (numeric fields must be converted first)

Important Behavior:
- Unmapped values return themselves unchanged
- Spaces are allowed in mapped values
- Mapping string is enclosed in single quotes

Basic Examples:

One-to-One Mapping:
CATEGORY map '1/A;2/B;3/C'
  Maps: 1→A, 2→B, 3→C
  Unmapped values (4, 5, etc.) return themselves

Many-to-One Mapping:
PROPTYPE map 'SF,SFD,SFA/A;C,CLR,CHR/B;PUD/C'
  Maps: SF,SFD,SFA → A
        C,CLR,CHR → B
        PUD → C
  Other values return themselves

State to Region Mapping:
STATE map 'VA,MD,DC/Mid-Atlantic;NY,NJ,PA/Northeast;CA/West'
  Maps: VA,MD,DC → Mid-Atlantic (spaces allowed)
        NY,NJ,PA → Northeast
        CA → West
  Other states (FL, TX, etc.) return themselves

Status Standardization:
STATUS map 'ACT,ACTIVE,A/ACTIVE;CLS,CLOSED,C/CLOSED'
  Maps: ACT,ACTIVE,A → ACTIVE
        CLS,CLOSED,C → CLOSED

Product Code Remapping:
PRODCODE map 'A,A1,A2/PREMIUM;B,B1/STANDARD;C,D/BASIC'
  Consolidates product codes into three tiers

Real-World Example:
PROPTYPE map 'SF,SFD,1F,SFA,DETACHED/SF;C,CONDO,CLR,CHR/CONDO;2F,3F,4F/MULTI;PUD,DPUD/PUD;MH,MOB/MFG'
  Standardizes 20+ property type codes into 5 categories

Usage Notes:
- Unmapped values pass through unchanged
- Case-sensitive matching
- First match wins (order matters)
- Can map to blank: 'X,Y,Z/' (maps to empty string)

Selection with map:
PROPTYPE map 'SF,SFD/SF;C,CLR/CONDO' in 'SF,CONDO'
  First standardize, then check membership
```

### Default Values
```
Function | Syntax Pattern                       | Example
---------|--------------------------------------|---------------------------
default  | default 'Field1,Field2,Field3' Value | default 'BALANCE' 0

Syntax: default 'FIELD1,FIELD2,FIELD3' DefaultValue
Purpose: Returns first existing non-blank field, or default value if all are blank
Result: Value from first valid field or the default

IMPORTANT Restrictions:
- FieldNames must be a LITERAL string constant - cannot be computed
- Field list is comma-separated, enclosed in single quotes
- DefaultValue must be a LITERAL constant - cannot be expression
- Fields are evaluated left to right

Examples:
default 'ORIGTERM' 360                    Use ORIGTERM if exists, else 360
default 'CURBAL,CBAL,CUR_BAL' 0          First existing field, or 0
default 'RATETYPE' 'F'                   Use RATETYPE if exists, else 'F'

Usage:
Handle missing fields gracefully
Provide fallback values
Support multiple field name variations
```

### Calculation Tables
```
Function   | Syntax Pattern           | Example
-----------|--------------------------|---------------------------
calctable  | calctable 'TableName'    | calctable 'ProductRules'

Usage: calctable 'TableName'
Executes a pre-defined calculation table with conditional logic
Replaces complex nested if statements
```

### Custom Business Logic
User-defined functions vary by implementation and business domain

---

## CONDITIONAL LOGIC

### if Statement
```
Syntax: if (condition)(trueValue)(falseValue)
        if condition (trueValue)(falseValue)    [parentheses optional around condition]

CRITICAL RULES:
- Both trueValue and falseValue MUST have the same data type (text, numeric, date)
- Parentheses around condition are optional
- Parentheses around both value branches are REQUIRED
- NO 'then' or 'else' keywords

Examples:
if (DISCOUNT gt 0)('SALE')('REGULAR')           [text result]
if (SCORE ge 500)('APPROVED')('DENIED')         [text result]
if (REGION in 'EAST,WEST')(1)(0)                [numeric result]
if (BALANCE eq 0)(0)(BALANCE)                   [numeric result]

Nested conditionals (nesting in false branch):
if (SCORE ge 700)('EXCELLENT')(if (SCORE ge 500)('GOOD')('FAIR'))
if (STATE in 'TX,CA,NY')('High Tax')(if (STATE in 'FL,TN,WA')('No Tax')('Medium Tax'))

Summary values expand to every record:
if (sum BALANCE gt 1000000)(1)(0)                [summary in condition]
if (BALANCE gt 0)((sum BALANCE))(0)              [summary in true branch expands to all rows]
```

### Expression Type Determination

**CRITICAL**: The overall expression type is determined by the **outermost** operation:

```
Comparison with Summary on ONE side (Selection Expression - returns boolean per record):
CURBAL gt (avg CURBAL)                           [field vs summary → selection, summary expands to every record]
(count ID (STATUS eq 'ACTIVE')) gt 0             [summary vs value → selection, summary expands to every record]

Comparison with Summary on BOTH sides (Summary Expression - returns single value):
(sum CURBAL) gt (sum ORIGBAL)                    [summary vs summary → SUMMARY result]
(wa RATE CURBAL) gt (avg RATE)                   [summary vs summary → SUMMARY result]

Arithmetic with Summary (depends on context):
CURBAL plus (avg CURBAL)                         [field + summary → record expression, summary expands to every record]
(sum CURBAL) plus (sum ORIGBAL)                  [summary + summary → SUMMARY result]

Rule: When both operands are summaries, the result is a summary (single scalar value).
      When one operand is a field/record expression, the summary value expands to every record.
```

### Complex Nested Expressions

CAS supports nesting expressions within selection statements:

```
Single level:
total AMOUNT (STATUS eq 'ACTIVE')
count ID (REGION in 'EAST,WEST')

Nested summary in selection:
(count ID (CATEGORY eq 'A')) gt 0
(total BALANCE (STATUS eq 'ACTIVE')) gt 1000000

Usage:
Counts or sums records matching inner condition, then tests result
Example: (count ID (TYPE eq 'SPECIAL')) gt 0
         Returns 1 if any TYPE='SPECIAL' records exist, 0 otherwise
```

---

## DUPLICATE DETECTION AND UNIQUE VALUES

### dupes (Flag Duplicates)
```
Syntax: (MinOccurrences) dupes Field
Purpose: Flag records that appear multiple times
Result: Boolean (1 if duplicate, 0 if unique)

Note: MinOccurrences is LEFT argument (comes before dupes)

Examples:
dupes LOANID                   Flag any LOANID appearing 2+ times
2 dupes ACCOUNTID              Flag accounts with 2+ records (same as above)
5 dupes NAME                   Flag names appearing 5+ times

Usage in Selection:
dupes CUSTOMERID               Select only duplicate customers
not (dupes TRANSACTIONID)      Select only unique transactions
3 dupes ZIPCODE                Select ZIPs with 3 or more records

Notes:
- Default minimum is 2 occurrences
- Does not respect selection criteria (checks entire dataset)
- All duplicates are flagged, not just first/last
```

### firstoccur (Flag First Occurrence)
```
Syntax: firstoccur Field
Purpose: Flag only the FIRST occurrence of each value
Result: Boolean (1 if first, 0 if subsequent)

Examples:
firstoccur LOANID              Flag first record for each loan
firstoccur ACCOUNTID           Flag first record for each account

Usage:
Create unique list by selecting only first occurrences
Select: firstoccur CUSTOMERID to get one record per customer

Comparison with dupes:
  dupes LOANID         Flags ALL duplicates (2nd, 3rd, 4th... occurrence)
  firstoccur LOANID    Flags ONLY first occurrence, skips rest
```

### unique (Count Unique Values)
```
Syntax: unique Field (SelectionStatement)
Purpose: Count distinct values in a field (Summary function)
Result: Single number

Examples:
unique CATEGORY                Count distinct categories
unique CUSTOMERID              Count unique customers
unique STATE (BALANCE gt 1000) Count unique states with balance > 1000

Usage:
Summary statistics in reports
Calculate diversity metrics
Verify data quality (expected vs actual unique count)
```

### uniquevals (List Unique Values)
```
Syntax: (MaxCount) uniquevals Field (SortFlag) (SelectionStatement)
Purpose: Return comma-separated list of unique values (Summary function)
Result: Text string

Note: MaxCount and SortFlag are LEFT arguments (come before uniquevals)

IMPORTANT Restrictions:
- Field CAN be an expression: uniquevals (uppercase STATE)
- SortFlag must be a LITERAL constant (0, 1, or 2) - cannot be field or expression
- SortFlag is RARELY needed - use only when sort order is specifically required
- MaxCount can be field or expression

SortFlag values (optional - use only when needed):
  0 = No sort (order as encountered) - DEFAULT
  1 = Sort ascending
  2 = Sort descending

Examples:
uniquevals CATEGORY                    'A,B,C,D,E' (most common - no sort flag)
3 uniquevals STATUS                    'ACTIVE,PENDING,CLOSED,(More...)'
uniquevals REGION 1                    'CENTRAL,EAST,SOUTH,WEST' (sorted ascending)
uniquevals REGION 2                    'WEST,SOUTH,EAST,CENTRAL' (sorted descending)
uniquevals TYPE 0 (BALANCE gt 1000)    List types with balance > 1000 (no sort)

Usage:
Display all values in a category
Create value lists for documentation
Quickly see data distribution
Limit display with MaxCount to avoid overflow
```

### Duplicate Detection Patterns

```
Find all duplicates:
dupes LOANID

Find unique records only:
not (dupes LOANID)

Get first occurrence of each value:
firstoccur ACCOUNTID

Get count of unique values:
unique CUSTOMERID

List all unique values:
uniquevals STATUS

Complex duplicate check:
dupes LOANID and (BALANCE gt 0)
  Flags duplicate loans that also have balance > 0

Combination for deduplication:
firstoccur CUSTOMERID and (STATUS eq 'ACTIVE')
  First active record for each customer
```

---

## LLM GENERATION CHECKLIST

When generating CAS expressions, verify:

- [ ] **No mathematical symbols** (`>`, `<`, `=`, `>=`, `<=`, `!=`)
- [ ] **All comparisons use functions** (`gt`, `ge`, `lt`, `le`, `eq`, `ne`)
- [ ] **Field names are UPPERCASE** (`UPBA`, `STATE`, `FICO`)
- [ ] **Function names are lowercase** (`gt`, `eq`, `in`, `total`)
- [ ] **`in` syntax is correct**:
  - Text: `FIELD in 'value1,value2,value3'` (comma-separated in quotes)
  - Numeric: `FIELD in value1 value2 value3` (space-separated, no quotes)
- [ ] **String literals use single quotes** (`'ACTIVE'`, `'PREMIUM'`)
- [ ] **Logical operators spelled out** (`and`, `or`, `not`)
- [ ] **Parentheses for complex conditions** (`(A and B) or C`)
- [ ] **Precision specified for rounding** (`.01 round VALUE`, not just `round VALUE`)
- [ ] **Range functions use correct syntax** (`FIELD rcc min max`)
- [ ] **Nested expressions properly parenthesized** (`(count ID (TYPE eq 'A')) gt 0`)
- [ ] **String search uses correct function** (`ss` for substring, `in` for list, `eq` for exact)
- [ ] **ziplookup field names in quotes** (`ziplookup ZIP 'POPULATION'`)
- [ ] **map syntax uses proper delimiters** (`FIELD map 'from1,from2/to;from3/to2'`)
- [ ] **grand expressions have doubled quotes** (`grand 'total AMT (STATUS eq ''ACTIVE'')'`)
- [ ] **rec syntax correct** (`(KEYFIELD rec function) VALUEFIELD`)
- [ ] **across lists multiple fields** (`total across FIELD1 FIELD2 FIELD3`)

---

## COMMON MISTAKES TO AVOID

### ❌ Wrong → ✅ Correct

```
MISTAKE: Using math symbols
❌ AMOUNT > 1000
❌ SCORE >= 500
❌ STATUS = 'ACTIVE'
✅ AMOUNT gt 1000
✅ SCORE ge 500
✅ STATUS eq 'ACTIVE'

MISTAKE: Wrong 'in' syntax
❌ REGION in ('EAST', 'WEST')
❌ REGION in (EAST WEST)
❌ REGION in ['EAST','WEST']
✅ REGION in 'EAST,WEST'

MISTAKE: Lowercase fields
❌ amount gt 1000
❌ status eq 'ACTIVE'
✅ AMOUNT gt 1000
✅ STATUS eq 'ACTIVE'

MISTAKE: Uppercase functions
❌ AMOUNT GT 1000
❌ STATUS EQ 'ACTIVE'
✅ AMOUNT gt 1000
✅ STATUS eq 'ACTIVE'

MISTAKE: Wrong quotes
❌ STATUS eq "ACTIVE"
❌ STATUS eq `ACTIVE`
✅ STATUS eq 'ACTIVE'

MISTAKE: Using && or ||
❌ (SCORE > 500) && (RATIO < 80)
❌ (STATUS == 'ACTIVE') || (STATUS == 'PENDING')
✅ (SCORE gt 500) and (RATIO lt 80)
✅ (STATUS eq 'ACTIVE') or (STATUS eq 'PENDING')

MISTAKE: Using ! for negation
❌ !REGION in 'EAST,WEST'
❌ !(AMOUNT > 10000)
✅ not REGION in 'EAST,WEST'
✅ not (AMOUNT gt 10000)

MISTAKE: Wrong string search function
❌ NAME in 'CORP'                (looking for exact match, not substring)
❌ NAME eq 'CORP'                (looking for exact 'CORP', not containing)
✅ NAME ss 'CORP'                (substring search - correct)

MISTAKE: ziplookup without quotes
❌ ziplookup ZIP POPULATION
❌ ziplookup ZIP CITY
✅ ziplookup ZIP 'POPULATION'
✅ ziplookup ZIP 'CITY'

MISTAKE: map syntax errors
❌ FIELD map A/B;C/D              (values not in quotes)
❌ FIELD map 'A:B,C:D'            (wrong delimiters)
✅ FIELD map 'A/B;C/D'            (correct syntax)
✅ FIELD map 'A,B/X;C,D/Y'        (many-to-one mapping)

MISTAKE: grand with single quotes
❌ grand 'total AMT (STATUS eq 'ACTIVE')'    (quotes not doubled)
✅ grand 'total AMT (STATUS eq ''ACTIVE'')'  (quotes doubled correctly)

MISTAKE: rec syntax wrong
❌ ACCOUNTID rec total BALANCE
❌ rec total BALANCE ACCOUNTID
✅ (ACCOUNTID rec total) BALANCE
✅ rectotal BALANCE ACCOUNTID     (optimized version)
```

---

## CONTEXT-SPECIFIC USAGE

### In Selection Criteria / WHERE Clauses
Use Boolean expressions (Selection Statements):
```
BALANCE gt 0
REGION in 'EAST,WEST,CENTRAL'
(SCORE ge 500) and (RATIO le 80)
not (STATUS eq 'CLOSED')
dupes ACCOUNTID
firstoccur LOANID
NAME ss 'CORP'
not okstate STATE
ziplookup ZIP 'POPULATION' gt 50000
```

### In Reports / Aggregations
Use Summary expressions:
```
total AMOUNT
count ID
wa VALUE WEIGHT
total AMOUNT (STATUS eq 'ACTIVE')
```

### In Calculations / Computed Fields
Use Record Level expressions:
```
PRICE plus TAX
QUANTITY times UNITPRICE
if (SCORE ge 500)('APPROVED')('DENIED')
CATEGORY map 'A,B/PREMIUM;C,D/STANDARD'
ziplookup ZIP 'STATE'
ziplookup ZIP 'POPULATION'
rectotal BALANCE ACCOUNTID
(ACCOUNTID rec total) BALANCE
total across BALANCE1 BALANCE2 BALANCE3
```

### In Constraints (Portfolio Optimizer)
```
Format: NAME  type FIELD (condition)  operator  target  tolerance  format

Examples:
AMT      total BALANCE                                eq  50000000   1000000   CI20
ACTIVE   pct BALANCE (STATUS eq 'ACTIVE')             gt  75         0.01      F7.1
EAST     pct BALANCE (REGION eq 'EAST')               lt  25         1         F7.1
HIGHVAL  pct BALANCE (AMOUNT gt 100000)               lt  50         1         F7.1
```

---

## TESTING YOUR EXPRESSIONS

Before using a CAS expression, verify it follows these patterns:

### Selection Statement Template
```
FIELD comparisonFunction value
FIELD in 'value1,value2,value3'
(condition1) logicalOperator (condition2)
not (condition)
```

### Summary Expression Template
```
summaryFunction FIELD
summaryFunction FIELD (selectionStatement)
wa FIELD WEIGHTFIELD
```

### Record Level Template
```
function FIELD
FIELD arithmeticFunction value
if (condition)(trueResult)(falseResult)
```

---

## QUICK REFERENCE CARD

### Comparisons (Relational)
- `gt` → greater than
- `ge` → greater than or equal
- `lt` → less than
- `le` → less than or equal
- `eq` → equal to
- `ne` → not equal to
- `in` → in list (text: `'a,b,c'`, numeric: `1 2 3`)

### Logical
- `and` → both conditions true
- `or` → either condition true
- `not` → negate/reverse

### Common Patterns
```
⍝ Numeric range
SCORE ge 500 and SCORE le 850

⍝ Using range functions
SCORE rcc 500 850              (range closed-closed)
SCORE between 500 850

⍝ Multiple states
REGION in 'EAST,WEST,CENTRAL,SOUTH'

⍝ Exclude specific values
not (STATUS eq 'CLOSED')

⍝ Complex condition
AMOUNT gt 100000 and SCORE ge 500 and RATIO le 80

⍝ Nested summary in condition
(count ID (TYPE eq 'PREMIUM')) gt 0

⍝ Validation checks
not okstate STATE
not validzip ZIP STATE
not okdate PROCESSDATE
```

### Memory Aid: "Functions, Not Symbols"
When writing CAS expressions, think **function names** (like programming), not **math class**.
- Range: `FIELD ge min and FIELD le max`
- List: `FIELD in 'value1,value2,value3'`
- Exclusion: `not (FIELD in 'value1,value2')`
- Complex: `(A and B) or (C and D)`

### Remember
- Functions: **lowercase**
- Fields: **UPPERCASE**
- Strings: **'single quotes'**
- No symbols: Use **function names**

---

## VERSION INFORMATION
- **System**: Capital Analytics System (CAS) 7.0
- **Expression Language**: CAS User Functions
- **Case Sensitivity**: Functions are case-sensitive (must be lowercase)
- **Field Names**: Must match exact case (typically UPPERCASE)
- **String Matching**: `in` function is case-sensitive

---

## EXAMPLES BY USE CASE

### High-Value Transaction Selection
```
Premium tier:
(SCORE ge 700) and (AMOUNT le 100000)

Active high-value:
(STATUS eq 'ACTIVE') and (BALANCE gt 50000)

Regional premium:
(REGION eq 'CENTRAL') and (CATEGORY eq 'PREMIUM')

Large accounts:
(BALANCE gt 1000000) and (TIER eq 'PLATINUM')
```

### Geographic Filters
```
Eastern regions:
REGION in 'EAST,NORTHEAST,SOUTHEAST'

Western regions:
REGION in 'WEST,NORTHWEST,SOUTHWEST'

Exclude specific area:
not (REGION eq 'INTERNATIONAL')
```

### Score-Based Tiers
```
Excellent:
SCORE ge 700

Good:
(SCORE ge 500) and (SCORE lt 700)

Fair:
SCORE lt 500

Multi-tier classification:
if (SCORE ge 700)('Excellent')(if (SCORE ge 500)('Good')('Fair'))
```

### Type Classification
```
Standard type:
CATEGORY eq 'A'

Premium type:
CATEGORY in 'A,B'

Special handling:
FLAG gt 0

Combined criteria:
(CATEGORY eq 'A') and (FLAG eq 0)
```

### Amount and Value Filters
```
Large transactions:
AMOUNT gt 100000

Small balances:
BALANCE lt 5000

High value:
VALUE gt 50000

Combined:
(AMOUNT gt 100000) and (VALUE gt 50000) and (STATUS eq 'ACTIVE')
```

## ADDITIONAL REAL-WORLD PATTERNS

Based on actual CAS usage, here are additional common patterns:

### Date Calculations
```
Calculate age in months:
AGE eq 1 plus ASOFDATE mdiff STARTDATE

Calculate maturity date:
MATDATE eq STARTDATE mplus (TERM minus 1)

Calculate previous date:
PREVDATE eq ASOFDATE mminus DELAY

Date from N months ago:
STARTDATE mminus 1
```

### Calculated Fields with Defaults
```
Ensure non-negative:
0 max BALANCE

Cap maximum:
LIMIT min REQUESTED

Default if zero:
if (RATIO eq 0)(DEFAULT_RATIO)(RATIO)

Field fallback:
default 'FIELD1,FIELD2,FIELD3' 0
```

### Complex Calculations
```
Calculate percentage:
100 times AMOUNT div TOTAL

Calculate with precision:
.01 round AMOUNT times RATE div 36000

Compound expression:
.01 round (BALANCE times RATE div 1200)

Max of calculation and zero:
0 max (TERM minus AGE)
```

### Validation Patterns
```
Check for valid data:
pct BALANCE (not okstate STATE)
pct BALANCE (not validzip ZIP STATE)
pct BALANCE (not okdate PROCESSDATE)

Flag records with issues:
not okstate STATE
not validzip ZIP STATE

Check non-zero:
RATIO gt 0
not (AMOUNT eq 0)
```

### Text Manipulation
```
Extract first character of code:
1 take CODE

Get last N characters:
3 takeright PAYHISTORY

Convert and extract:
makenum 1 take ljust TEXTFIELD

Concatenate with formatting:
TERM cat ' months'
```

### Summary with Conditions
```
Weighted averages with filters:
nzwa RATE BALANCE
wa TERM BALANCE (STATUS eq 'ACTIVE')

Percentage calculations:
pct BALANCE (CATEGORY in 'A,B')
percentacross BALANCE (TYPE eq 'PREMIUM')

Top N by group:
1 top 3 REGION BALANCE
1 top 5 CATEGORY AMOUNT

Conditional summaries:
total BALANCE (STATUS eq 'ACTIVE')
low RATE (TYPE eq 'FIXED')
```

### Range-Based Selections
```
Age ranges:
AGE rcc 0 12               (0-12 months inclusive)
AGE rco 12 24              (12 inclusive, 24 exclusive)

Score tiers:
SCORE rco 500 600
SCORE rco 600 700
SCORE rco 700 800

Using between:
RATIO between 50 100
VALUE between 1000 10000
```

### Nested Summary Tests
```
Test if any records exist:
(count ID (TYPE eq 'SPECIAL')) gt 0

Test if total exceeds threshold:
(total BALANCE (REGION eq 'EAST')) gt 1000000

Check for presence:
(count ID (FLAG eq 1)) gt 0
```

### Record-Level Group Aggregations
```
Get group totals for each record:
rectotal BALANCE ACCOUNTID

Get group max/min for each record:
recmax AMOUNT CUSTOMERID
recmin DATE ACCOUNTID

Apply any summary function by group:
(LOANID rec mode) STATUS
(ACCOUNTID rec uniquevals) PRODUCT

Calculate percentage of group:
AMOUNT div rectotal AMOUNT ACCOUNTID
```

### Row-Wise Calculations
```
Sum across multiple fields:
total across BALANCE1 BALANCE2 BALANCE3

Average across multiple scores:
avg across SCORE1 SCORE2 SCORE3

Max/min across fields:
high across VALUE1 VALUE2 VALUE3
low across VALUE1 VALUE2 VALUE3
```

### Duplicate Detection and Deduplication
```
Flag all duplicates:
dupes ACCOUNTID
5 dupes NAME                 (flag if appears 5+ times)

Flag only unique records:
not (dupes ACCOUNTID)

Flag first occurrence:
firstoccur CUSTOMERID

Count unique values (summary):
unique STATUS
unique CATEGORY (BALANCE gt 1000)

List unique values (summary):
uniquevals CATEGORY
3 uniquevals REGION          (top 3 values)
uniquevals STATUS 1          (sorted ascending, 1=sort flag)

Deduplication selection:
firstoccur LOANID and (STATUS eq 'ACTIVE')
```

### Geographic and Demographic Lookups
```
Get ZIP code data:
ziplookup ZIP 'STATE'
ziplookup ZIP 'POPULATION'
ziplookup ZIP 'INCOMEPERHOUSEHOLD'
ziplookup ZIP 'COUNTY'

Use in calculations:
ziplookup ZIP 'WHITEPOPULATION' div ziplookup ZIP 'POPULATION'

Use in selection:
ziplookup ZIP 'POPULATION' gt 50000
ziplookup ZIP 'STATE' eq 'CA'
ziplookup ZIP 'CBSATYPE' eq 'Metro'

Validation:
ziplookup ZIP 'STATE' eq STATE    (verify ZIP matches state)
```

### Code Remapping
```
Simple one-to-one:
STATUS map '1/ACTIVE;2/CLOSED;3/PENDING'

Many-to-one consolidation:
CATEGORY map 'A,A1,A2/PREMIUM;B,B1/STANDARD;C,D/BASIC'

Property type standardization:
PROPTYPE map 'SF,SFD,SFA/SF;C,CLR,CHR/CONDO;PUD,DPUD/PUD'

Then use in selection:
PROPTYPE map 'SF,SFD/SF;CONDO,C/CONDO' eq 'SF'
```

### String Search Patterns
```
Substring search:
NAME ss 'INC'
DESCRIPTION ss 'PREMIUM'

Check character existence:
PAYHIST element '345'

Exact match:
STATUS eq 'ACTIVE'

List membership:
STATUS in 'ACTIVE,PENDING,CLOSED'

Combined:
(NAME ss 'CORP') or (NAME ss 'INC')
```

## Related help

- [User Functions](#Content/UserFunctions/index) - Select a function to see its syntax, inputs, results and examples.
- [User Function Cheat Sheet](#Content/HelpTopics/User-Function-Cheat-Sheet) - Find common functions by task and compare example expressions.
- [Expression Builder](#Content/HelpTopics/Expression-Builder) - Learn how to write and test expressions in CAS. Press F3 in a calculation or selection statement to open the Expression Builder.

---

## LLM PROMPT TEMPLATE

When asked to generate CAS expressions, use this mental template:

```
1. Identify the intent (filter/aggregate/calculate)
2. Determine expression type (Selection/Summary/Record)
3. Identify required fields (make UPPERCASE)
4. Choose correct functions (make lowercase)
5. Apply proper syntax:
   - Comparisons: use gt, ge, lt, le, eq, ne (never >, <, =)
   - Lists: use 'value1,value2,value3' format
   - Logic: use and, or, not (never &&, ||, !)
   - Strings: use 'single quotes'
6. Verify no mathematical symbols used
7. Test against checklist above
```

---

**END OF GUIDE**

Reference this document whenever generating CAS expressions to maximize syntactic accuracy. Always review and test generated expressions before relying on them.
