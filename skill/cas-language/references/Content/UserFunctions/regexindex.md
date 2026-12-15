# regexindex<span style="float:right;font-size:14pt;"> - Text</span>

Locate the starting position(s) of one or more search matches.

### Description

Find where a regular expression matches the text. The first character is at position 1. By default, only the first match is returned. Use a limit of 0 to find all matches.

### Examples
```
regexindex EMAIL '@'
regexindex TEXT '\d'
```

### Syntax

```
(Limit) regexindex TextField SearchPhrase
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Limit | Numeric | Constant | 0 for all matches, a positive number for up to that many matches, or a negative number for just that match, such as (-2) for the second match. | Yes | 1

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Field being searched | No | 
SearchPhrase | Text | Constant |  | No | 

### Result
Type: Numeric, Text

For a limit of 1 or a negative limit, the starting position or 0 if not found. For 0 or a limit greater than 1, Text with positions separated by &#39;|&#39; by default, or blank if not found.
