# sumdigits<span style="float:right;font-size:14pt;"> - Text, Numeric</span>

Sum the individual digit characters (0-9) in a text string.

### Description

sumdigits sums individual digit characters (0-9) in a text string. Non-digit characters are ignored.

Decimal points ('.') and negative signs ('-') are treated as non-digits and ignored.

### Examples
```
sumdigits '01x34'
sumdigits 'a1b2c3'
sumdigits '1 2 3'
sumdigits IDFIELD
```

### Syntax

```
sumdigits TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Text field containing digit characters (0-9) to be summed. | No | 

### Result
Type: Numeric

Sum of the individual digit characters (0-9).
