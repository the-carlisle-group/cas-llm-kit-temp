# charfromcode<span style="float:right;font-size:14pt;"> - Text</span>

Convert Unicode code points or UTF-8 byte sequences to character strings.

### Description

Convert Unicode code points or UTF-8 byte sequences to character strings

Supports three input formats: decimal code points, hex code points with 0x prefix, or UTF-8 byte sequences as hex

Numeric input is always treated as Unicode code points

String input with 0x prefix is treated as hex Unicode code points

String input without 0x prefix is treated as UTF-8 byte sequence (pairs of hex digits)

### Examples
```
charfromcode 8364
charfromcode 72 101 108 108 111
charfromcode '0x20AC'
charfromcode '0x48 0x65 0x6C'
charfromcode 'E282AC'
charfromcode '48656C6C6F'
```

### Syntax

```
charfromcode CodePoints
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CodePoints | Numeric, Text | Constant | Unicode code points (decimal integers), hex code points (with 0x prefix), or UTF-8 byte sequence (hex pairs without 0x) | No | 

### Result
Type: Text

Character string
