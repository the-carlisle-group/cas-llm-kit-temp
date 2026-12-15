
# Scripting Rules

The CAS scripting language is an object-oriented environment used for advanced data processing and automation. It allows the user to reference many existing reports, imports, and other objects in their processes.

The object model consists of **Objects**, **Methods**, and **Properties** that are used to define script logic and processes.

Objects are always initiated by using the `.New` method and require at least one argument. Check the help of each object for required input. A zero `0` or `''` can be used to instantiate any object that does not have an explicit required argument.

## Order of Operations

CAS executes expressions from **right to left**. This is different from most traditional programming languages that evaluate left to right.

## User Expressions
CAS expressions are used to perform logical operations, manipulate, and summarize data.

User expressions should always use the mathematical functions by name and not by symbols. Using symbols directly may have unintended consequences because they may not map as expected. For example, in CAS, the `*` operation is power, while in many other languages this would be multiplication (`×`).

The forward slash `/` character does not map to division and must not be used.

User expressions have right-to-left order of execution.

### Right-to-Left Evaluation

In CAS, operations are evaluated starting from the rightmost element and proceeding leftward.

**Example:**
```
2 times 3 plus 4
⍝ Evaluates as: (3 + 4) × 2
⍝ Not as (2 × 3) + 4

2 plus 3 times 4
⍝ Evaluates as: 2 + (3 times 4) = 2 + 12 = 14
⍝ NOT as (2 plus 3) times 4 = 20
```

### All Operations Have Equal Precedence

Unlike conventional mathematical notation, CAS does not give higher precedence to multiplication and division over addition and subtraction. All operations are evaluated strictly right to left.

**Example:**
```
10 minus 5 plus 3
⍝ Evaluates as: 10 minus (5 plus 3) = 10 - 8 = 2
⍝ NOT as (10 minus 5) plus 3 = 8
```

### Using Parentheses to Control Order

Use parentheses `()` to override the default right-to-left evaluation and control the order of operations explicitly.

**Examples:**
```
⍝ Force left-to-right evaluation
(10 minus 5) plus 3    ⍝ Equals 8

⍝ Control complex expressions
((2 plus 3) times 4)   ⍝ Equals 20

⍝ Method chaining with controlled order
value ← (myNumber.Plus 10).Times 2
```

### Best Practices

- Always use parentheses when the evaluation order matters
- Be explicit with parentheses in complex expressions to avoid confusion
- Remember: when in doubt about evaluation order, add parentheses for clarity
- Test your expressions to ensure they evaluate as intended

### Common Pitfalls

**Problem:**
```
100 div 10 times 2
⍝ Evaluates as: 100 / (10 * 2) = 100 / 20 = 5
⍝ You might expect: (100 / 10) * 2 = 20
```

**Solution:**
```
(100 div 10) times 2  ⍝ Now equals 20
```

It is strongly encouraged to write expressions in right-to-left syntax, which usually removes the need for any parentheses and allows the user to evaluate complex logic with minimal code.

## Methods

Object methods are used to execute actions. Generally, these apply to object instances, with the exception of static methods that can perform an action or return a result without an object state.

**Examples:**
- Instance methods: `Numeric.Plus 1`
- Static methods: `CasSession.GetCurrentFile ''`

When a method requires more than one argument, arguments should be separated by a space. Commas `,` should not be used to separate arguments in CAS scripting.

**Examples:**
- Multiple arguments: `Shell.GetFileList 'c:\temp\' 1`

## Properties

Properties set object instance state settings. These are usually set prior to executing a method. On rare occasions, a property will be used to retrieve a value after the execution of a method.

**Examples:**
- Setting a property: `myObject.Property ← Boolean.New 0`
- Reading a property: `result ← myObject.Property`

## Strings

Scripting strings are defined by enclosing character data with single quotes (`'`).

**Example:**
```
CS ← CharString.New 'This is a string'
```

**Escaping Single Quotes:**
When you need a single quote within a string, use four consecutive single quotes (`''''`) to insert a single quote into the string.

**Example:**
```
CS ← CharString.New 'That''''s it.'
```

**Double Quote Support:**
Certain methods, such as `RecordSet.Select` and `RecordSet.Execute`, will accept double quotes within a string and internally convert them to single quotes. This makes writing CAS User Function expressions easier.

Strings are represented by the `CharString` object.

### String Operations

The `CharString` object provides many methods for string manipulation:

Method | Description | Example
--|--|--
`Cat` | Concatenate strings | `(CharString.New 'Hello ').Cat CharString.New 'World'`
`ToUpper` | Convert to uppercase | `(CharString.New 'hello').ToUpper ''`
`ToLower` | Convert to lowercase | `(CharString.New 'HELLO').ToLower ''`
`Length` | Get string length | `(CharString.New 'Hello').Length ''`
`Take` | Get first N characters | `(CharString.New 'Hello World').Take Numeric.New 5`
`Drop` | Remove first N characters | `(CharString.New 'Hello World').Drop Numeric.New 6`
`IndexOf` | Find position of substring starting at index 0 | `(CharString.New 'Hello World').IndexOf (CharString.New 'World') 0`
`Replace` | Replace text | `(CharString.New 'Hello').Replace 'e' 'a'`
`Trim` | Remove leading/trailing spaces | `(CharString.New '  text  ').Trim ''`

### String Comparison

| Method | Description | Example |
|--------|-------------|---------|
| `Equal` | Equal (case-sensitive) | `(CharString.New 'test').Equal CharString.New 'test'` |
| `EqIgnoreCase` | Equal (case-insensitive) | `(CharString.New 'Test').EqIgnoreCase CharString.New 'TEST'` |
| `Contains` | Check if contains substring | `(CharString.New 'Hello World').Contains CharString.New 'World'` |
| `StartsWith` | Check if starts with | `(CharString.New 'Hello').StartsWith CharString.New 'He'` |
| `EndsWith` | Check if ends with | `(CharString.New 'Hello').EndsWith CharString.New 'lo'` |

### Example: String Processing

```
⍝ Process user input
userInput ← CharString.New '  John Doe  '
cleanName ← userInput.Trim ''
upperName ← cleanName.ToUpper ''
greeting ← (CharString.New 'Hello, ').Cat upperName
greeting.Show ''  ⍝ Displays: "Hello, JOHN DOE"
```

## Dates

Dates are represented by the `DateStamp` object.

The DateStamp constructor takes a `0`, which returns today's date, or a `YYYYMMDD` formatted integer representing a specific date.

**Example:**
```
today ← DateStamp.New 0
specificDate1 ← DateStamp.New 20251006
value ← Numeric.New 20251006
specificDate2 ← DateStamp.New value
```

### Date Operations

The `DateStamp` object provides methods for date calculations and formatting:

| Method | Description | Example |
|--------|-------------|---------|
| `AddDays` | Add days to date | `(DateStamp.New 20251006).AddDays Numeric.New 30` |
| `AddMonths` | Add months to date | `(DateStamp.New 20251006).AddMonths Numeric.New 3` |
| `AddYears` | Add years to date | `(DateStamp.New 20251006).AddYears Numeric.New 1` |
| `DaysBetween` | Calculate days between dates | `(DateStamp.New 20251101).DaysBetween DateStamp.New 20251006` |
| `MonthsBetween` | Calculate months between dates | `(DateStamp.New 20251201).MonthsBetween DateStamp.New 20251006` |
| `YearsBetween` | Calculate years between dates | `(DateStamp.New 20261006).YearsBetween DateStamp.New 20251006` |

### Date Formatting

| Method | Description | Example |
|--------|-------------|---------|
| `ToString` | Convert to string (YYYYMMDD) | `(DateStamp.New 20251006).ToString ''` |
| `ToStringFormatted` | Custom format | `(DateStamp.New 20251006).ToStringFormatted 'MM/DD/YYYY'` |
| `GetYear` | Extract year | `(DateStamp.New 20251006).GetYear ''` |
| `GetMonth` | Extract month | `(DateStamp.New 20251006).GetMonth ''` |
| `GetDay` | Extract day | `(DateStamp.New 20251006).GetDay ''` |
| `GetDayOfWeek` | Get day of week (0=Sunday) | `(DateStamp.New 20251006).GetDayOfWeek ''` |

### Example: Date Calculations

```
⍝ Calculate age and future date
birthDate ← DateStamp.New 19900315
today ← DateStamp.New 0
age ← today.YearsBetween birthDate
futureDate ← today.AddYears Numeric.New 5

age.Show ''           ⍝ Display age
futureDate.Show ''    ⍝ Display future date
```

## Numbers

Numbers are represented by the `Numeric` object. The Numeric object can represent integers and floating-point numbers.

**Example:**
```
myNumber ← Numeric.New 42
calculation ← Numeric.New 3.14159
negativeNum ← Numeric.New -25.5
```

### Arithmetic Operations

The `Numeric` object provides comprehensive mathematical operations:

 Method | Description | Example
--|--|--
 `Plus` | Addition | `(Numeric.New 5).Plus Numeric.New 3` ⍝ Result: 8
 `Minus` | Subtraction | `(Numeric.New 10).Minus Numeric.New 4` ⍝ Result: 6
 `Times` | Multiplication | `(Numeric.New 6).Times Numeric.New 7` ⍝ Result: 42
 `Div` | Division | `(Numeric.New 15).Div Numeric.New 3` ⍝ Result: 5
 `Power` | Exponentiation | `(Numeric.New 2).Power Numeric.New 3` ⍝ Result: 8
 `Modulus` | Modulo (remainder) | `(Numeric.New 10).Modulus Numeric.New 3` ⍝ Result: 1

### Mathematical Functions

| Method | Description | Example |
|--------|-------------|---------|
| `AbsVal` | Absolute value | `(Numeric.New -5).AbsVal ''` ⍝ Result: 5 |
| `Floor` | Round down | `(Numeric.New 3.9).Floor ''` ⍝ Result: 3 |
| `Ceiling` | Round up | `(Numeric.New 3.1).Ceiling ''` ⍝ Result: 4 |
| `Max` | Maximum of two values | `(Numeric.New 5).Max Numeric.New 8` ⍝ Result: 8 |
| `Min` | Minimum of two values | `(Numeric.New 5).Min Numeric.New 8` ⍝ Result: 5 |

## Booleans

Booleans are represented by the `Boolean` object and are used for logical operations and control flow.

- 0 - False
- 1 - True

**Example:**
```
isTrue ← Boolean.New 1
isFalse ← Boolean.New 0
```

## Lists

Lists and collections are represented by various collection objects such as `StringList`, `NumericList`, and `Collection`.

**Examples:**
```
names ← StringList.New ''
names.Add 'John'
names.Add 'Jane'

numbers ← NumericList.New ''
numbers.Add 1
numbers.Add 2

items ← Collection.New ''
items.Add Numeric.New 1
items.Add DateStamp.New 0
```

### List Operations

All list objects provide common methods for manipulation:

| Method | Description | Example |
|--------|-------------|---------|
| `Add` | Add item to list | `myList.Add 'New Item'` |
| `Remove` | Remove item by value | `myList.Remove 'Item'` |
| `RemoveAt` | Remove item by index | `myList.RemoveAt Numeric.New 0` |
| `Clear` | Remove all items | `myList.Clear ''` |
| `Count` | Get number of items | `myList.Count ''` |
| `GetValue` | Get item by index | `myList.GetValue Numeric.New 0` |
| `SetValue` | Set item by index | `myList.SetValue Numeric.New 0 'New Value'` |
| `Contains` | Check if contains item | `myList.Contains 'Item'` |
| `IndexOf` | Find index of item | `myList.IndexOf 'Item'` |

## Assignment

Variables are assigned using the left arrow symbol (`←`).

Variables can be assigned from various sources:

| Description | Example |
|-------------|---------|
| Object instances | `myString ← CharString.New 'Hello'` |
| Result of properties | `fileName ← myFile.Name` |
| Result of methods | `currentFile ← CasSession.GetCurrentFile ''` |
| Literals (discouraged) | `x ← 1` or `name ← 'Test'` |

> **Best Practice:** It is encouraged not to use literals whenever possible. You should always use the built-in objects to represent values for better type safety and consistency.

### Inserting the Assignment Symbol

The assignment symbol (`←`) is a special character and **cannot** be typed as a regular keyboard character. Do not use `=` (equals sign) or `<-` (less-than hyphen) as substitutes - they will not work.

There are three ways to insert the assignment symbol:

1. **Toolbar Button:** Click the `←` button in the toolbar to insert an assignment symbol at the current cursor position.
2. **F10 Key:** Press F10 to insert an assignment symbol at the current cursor position.
3. **Type Shortcut:** Type `==` (two equals signs) and the character combination will be automatically converted to an assignment symbol (`←`).

## Logical Operations
CAS provides logical operators for conditional logic and comparisons. These operators are used with the `Boolean`, `Numeric`, and `DateStamp` objects and in control flow statements.

All comparison operations are performed using named methods, not symbols. The most common operations are listed below, but many more are documented in each object's reference.

### Boolean Object Comparison Operators

 Method | Description | Example
 --|--|--
 `Eq` | Equal to | `(Boolean.New 1).Eq Boolean.New 1` returns true
 `And` | Logical AND | `(Boolean.New 1).And Boolean.New 1` returns true
 `Or` | Logical OR | `(Boolean.New 1).Or Boolean.New 0` returns true
 `Not` | Logical NOT | `(Boolean.New 1).Not ''` returns false
 `IsTrue` | Returns true if value is true | `(Boolean.New 1)` returns true
 `IsFalse` | Returns true if value is false | `(Boolean.New 0).IsFalse ''` returns true

### Numeric Object Comparison Operators

 Method | Description | Example
 --|--|--
 `Eq` | Equal to | `(Numeric.New 5).Eq Numeric.New 5` returns true
 `Lt` | Less than | `(Numeric.New 3).Lt Numeric.New 5` returns true
 `Le` | Less than or equal to | `(Numeric.New 5).Le Numeric.New 5` returns true
 `Gt` | Greater than | `(Numeric.New 5).Gt Numeric.New 3` returns true
 `Ge` | Greater than or equal to | `(Numeric.New 5).Ge Numeric.New 5` returns true
 `Ne` | Not equal to | `(Numeric.New 5).Ne Numeric.New 3` returns true

### DateStamp Object Comparison Operators

 Method | Description | Example
 --|--|--
 `Eq` | Equal to | `(DateStamp.New 20250101).Eq DateStamp.New 20250101` returns true
 `Ne` | Not equal to | `(DateStamp.New 20250101).Ne DateStamp.New 20250102` returns true
 `Lt` | Less than (earlier) | `(DateStamp.New 20250101).Lt DateStamp.New 20250102` returns true
 `Le` | Less than or equal to | `(DateStamp.New 20250101).Le DateStamp.New 20250101` returns true
 `Gt` | Greater than (later) | `(DateStamp.New 20250102).Gt DateStamp.New 20250101` returns true
 `Ge` | Greater than or equal to | `(DateStamp.New 20250101).Ge DateStamp.New 20250101` returns true

## Control Structures
CAS provides several control structures for conditional execution and looping.

*Parentheses around condition statements can be omitted if nested expressions are not used.*

### If Statements

The `:If` statement allows conditional execution of code blocks.

**Syntax:**
```
:If condition
    ⍝ Code to execute if condition is true
:EndIf
```

**Example:**
```
:If amount.Gt Numeric.New 100
    message ← CharString.New 'Amount exceeds limit'
    message.Show ''
:EndIf
```

### If-Else Statements

Use `:Else` for alternative execution paths.

**Syntax:**
```
:If condition
    ⍝ Code if true
:Else
    ⍝ Code if false
:EndIf
```

**Example:**
```
:If (balance.Gt Numeric.New 0)
    status ← CharString.New 'Credit'
:Else
    status ← CharString.New 'Debit'
:EndIf
```

### If-ElseIf-Else Statements

Chain multiple conditions using `:ElseIf`.

**Syntax:**
```
:If condition1
    ⍝ Code if condition1 is true
:ElseIf condition2
    ⍝ Code if condition2 is true
:Else
    ⍝ Code if all conditions are false
:EndIf
```

**Example:**
```
:If (score.Gt Numeric.New 90)
    grade ← CharString.New 'A'
:ElseIf (score.Gt Numeric.New 80)
    grade ← CharString.New 'B'
:ElseIf (score.Gt Numeric.New 70)
    grade ← CharString.New 'C'
:Else
    grade ← CharString.New 'F'
:EndIf
```

### For Loops

The `:For` statement iterates over a range of values.

**Syntax:**
```
:For variable :In collection
    ⍝ Code to execute for each item
:EndFor
```

**Example:**
```
numbers ← NumericList.New ''
numbers.Add 1
numbers.Add 2
numbers.Add 3

:For num :In numbers
    (num.Times Numeric.New 2).Show ''
:EndFor
```

### While Loops

The `:While` statement executes code as long as a condition is true.

**Syntax:**
```
:While condition
    ⍝ Code to execute while condition is true
:EndWhile
```

**Example:**
```
counter ← Numeric.New 0
:While (counter.Lt Numeric.New 5)
    counter.Show ''
    counter ← counter.Plus Numeric.New 1
:EndWhile
```

### Leave Statement

Use `:Leave` to exit a loop prematurely.

**Example:**
```
numbers ← NumericList.New 1 5 9 10 12
:For num :In numbers
    :If (num.Gt Numeric.New 10)
        :Leave
    :EndIf
    num.Show ''
:EndFor
```

### Continue Statement

Use `:Continue` to skip the rest of the current iteration and proceed to the next one.

**Example:**
```
numbers ← NumericList.New 1 5 9 10 12
:For num :In numbers
    :If (num.Eq Numeric.New 0)
        :Continue
    :EndIf
    result ← (Numeric.New 100).Div num
    result.Show ''
:EndFor
```

## Comments

Comments are defined by the `⍝` symbol. Comments can be placed on any standalone line or after the end of user-defined code.

**Examples:**
```
⍝ This is a standalone comment
myVariable ← CharString.New 'Hello' ⍝ This is an inline comment
```

### Inserting a Comment Symbol

There are three ways to insert a comment symbol:

1. **Toolbar Button:** Click the `⍝` button in the toolbar to insert a comment symbol at the current cursor position.
2. **F11 Key:** Press F11 to insert a comment symbol at the current cursor position.
3. **Type Shortcut:** Type `// ` (forward slash, forward slash, space) and the character combination will be automatically converted to a comment symbol (`⍝`).

### Commenting Multiple Lines

To comment out a block of lines, select the lines and click the `⍝⍝` button in the toolbar. To uncomment selected lines, hold Ctrl and click the `⍝⍝` button.

## Variable Naming Conventions

When naming variables in CAS scripts, follow these best practices:

- Use descriptive names that clearly indicate the variable's purpose
- Use camelCase for multi-word variable names (e.g., `currentRecord`, `totalAmount`)
- Avoid single-letter variable names except for simple loop counters
- Use meaningful prefixes when working with specific object types
- Starting variables with lowercase characters can be helpful to quickly identify an object instance vs an object class reference.

**Examples:**
```
customerRecord ← RecordSet.New
totalSales ← Numeric.New 0
reportTitle ← CharString.New 'Monthly Sales Report'
```

## Reserved Words

All object names are reserved words and cannot be used for assignment. This includes all built-in objects like `CharString`, `Numeric`, `Boolean`, `DateStamp`, `RecordSet`, `StringList`, and many others. Using an object name as a variable name will cause an error.

### Complete List of Reserved Object Names

The following object names are reserved and cannot be used as variable names:

`Boolean`, `CalendarView`, `CashFlow`, `CasItems`, `CasSession`, `CharString`, `Collection`, `ColStat`, `CrossTab`, `CASReport`, `DataList`, `Date`, `DateStamp`, `DateTime`, `EditSet`, `Evaluate`, `ExcelFile`, `Export`, `Field`, `FieldCompare`, `Frequency`, `Import`, `Mail`, `MultilevelPooling`, `NameScrub`, `Number`, `Numeric`, `Object`, `Pricing`, `Range`, `Record`, `RecordSet`, `Report`, `Result`, `RTFDocument`, `Sampling`, `ScrubSheet`, `Select`, `Shell`, `String`, `StringList`, `SQLExport`, `SQLImport`, `TextFile`, `Time`, `TimeSeries`, `TimeStamp`, `Var`, `Wizard`, `WordFile`, and all Wizard-related objects.

### System Reserved Words

The following words are reserved for system functions and cannot be used as variable names:

- `cseval` - Evaluates CAS expressions
- `stop` - Debugging breakpoint
- `today` - Returns the current date
- `∆FOO` - Internal function
- `∆gbv` - Internal function
- `∆gcv` - Internal function

*More reserved names may be defined in future releases.*

### Examples of Invalid Variable Names

```
⍝ These will cause errors:
CharString ← 'Invalid'          ⍝ CharString is a reserved object name
Numeric ← 42                    ⍝ Numeric is a reserved object name
cseval ← 'Invalid'              ⍝ cseval is a system function
```

### Valid Variable Names

```
⍝ These are valid:
myString ← CharString.New 'Valid'
customerName ← CharString.New 'John Doe'
totalAmount ← Numeric.New 1000
```

## Parentheses

Parentheses `()` are used in CAS scripting for several important purposes:

### 1. Order of Operations

Use parentheses to control the order of method execution.

### 2. Method Chaining

When chaining methods, parentheses let you evaluate methods and properties on the result of operations:
```
⍝ Chain methods with parentheses for clarity
myNumber ← Numeric.New 10
myString ← CharString.New 'Test'
finalValue ← (myNumber.Plus 10).ToString ''
upperString ← (myString.Trim '').ToUpper ''
formatted ← (CharString.New 'Today: ').Cat (DateStamp.New 0).ToString ''
```

### 3. Accessing Properties After Method Calls

Use parentheses to access properties of objects returned by methods:

**Examples:**
```
⍝ Access properties of returned objects
fileName ← (CasSession.GetCurrentFile '').FileName
```

### Best Practices for Parentheses

- Use parentheses when the order of operations might be ambiguous
- Add parentheses for complex expressions to improve readability
- Be consistent in your use of parentheses throughout your scripts
- When in doubt, use parentheses to make your intentions clear

## Error Handling

CAS scripts should include proper error handling to ensure robust execution. It is recommended to check object properties for valid states prior to execution. Sometimes this is not possible and a `:Trap` statement can be used to catch and handle errors.

### Basic Error Handling

The `:Trap 0` statement catches all errors within the `:Trap - :EndTrap` block:
```
:Trap 0
    file ← ExcelFile.New 'c:\temp\file-thats-missing.xlsx'
:Else
    SL ← CasSession.GetErrorDetails''
    (SL.GetValue 'EM').Show''            ⍝ Show Error Message
    (SL.GetValue 'EN').Show''            ⍝ Show Error Number
:EndTrap
```

## Script Organization

For better maintainability and readability:

- Group related functionality together
- Use comments to explain complex logic
- Keep scripts modular by breaking down large processes into smaller, focused sections and using subscripts
- Document the purpose of each script at the beginning
- Use a consistent variable naming convention

### Subscripts

Subscripts let one script run another script, pass arguments in, and optionally return values to the parent script.

See [Subscripts](#Content/Scripting/HowTo/Subscripts) for a practical guide and examples.

Quick example:

Parent script:
```
RS ← CasSession.GetCurrentFile ''
S ← RS.GetItem '\Scripts\SecondScript'
R ← Shell.ExecuteScript S (CharString.New 'Alex')
R.Show ''
```

Subscript:
```
name ← Shell.GetScriptArgument 0
out ← CharString.New cseval 'Hello {name}'
Shell.SetScriptResult out
```

## Quick Reference

### Essential Syntax Elements

| Element | Symbol/Syntax | Purpose |
|---------|---------------|---------|
| Assignment | `←` | Assign values to variables |
| Comment | `⍝` | Add comments to code |
| String delimiter | `'` | Define string literals |
| Escape single quote | `''''` | Insert single quote in string |
| Right-to-left evaluation | Default | Order of operations |
| Parentheses | `()` | Control evaluation order |

### Control Structure Templates

```
⍝ If statement
:If condition
    ⍝ code
:EndIf

⍝ If-Else statement
:If condition
    ⍝ code if true
:Else
    ⍝ code if false
:EndIf

⍝ For loop
:For item :In collection
    ⍝ process item
:EndFor

⍝ While loop
:While condition
    ⍝ code
:EndWhile

⍝ Error handling
:Trap 0
    ⍝ code that might fail
:Else
    ⍝ handle error
:EndTrap
```

### Best Practices Checklist

- ✅ Use descriptive variable names
- ✅ Initialize objects with `.New` method
- ✅ Use objects instead of literals
- ✅ Write expressions right-to-left when possible
- ✅ Add comments for complex logic
- ✅ Include error handling for file operations
- ✅ Test expressions to verify evaluation order
- ✅ Use consistent naming conventions
- ✅ Group related functionality together
- ✅ Document script purpose at the beginning
