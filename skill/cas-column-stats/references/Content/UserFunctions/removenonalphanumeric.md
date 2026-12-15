# removenonalphanumeric<span style="float:right;font-size:14pt;"> - Text</span>

Remove non-alphanumeric characters from a text field, replacing them with spaces.

### Description

Code|Description
 -- |  --
0|Default - Replace all non-alphanumeric characters with spaces. Keep only letters A-Z and numbers. Embedded extraneous spaces are preserved.
1|Replace non-alphanumeric characters with spaces. Keep letters A-Z, numbers, and single quotes (').

### Examples
```
removenonalphanumeric '123-45-6789' 
```

### Syntax

```
removenonalphanumeric TextField (code) (replaceChar) (keepChars)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Raw data | No | 
code | Numeric | Constant | Code to specify whether to keep single quotes. | Yes | 0
replaceChar | Text | Constant | Single character to replace with. | Yes | &#39; &#39;
keepChars | Text | Constant | Extra characters to keep from being replaced. | Yes | &#39;&#39;

### Result
Type: Text

Remove non-alphanumeric characters from a field, replacing them with spaces.
