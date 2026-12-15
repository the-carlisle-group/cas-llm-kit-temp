# uligenerate<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Generates a ULI with a check digit.

### Description

<a href="https://www.govinfo.gov/content/pkg/CFR-2016-title12-vol8/xml/CFR-2016-title12-vol8-part1003.xml" target="_blank">Click here to see govinfo.gov for details.</a>

### Examples
```
uligenerate LEIANDIDFIELD
```

### Syntax

```
uligenerate LEIID
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LEIID | Text | Field, Constant | Combination of LEI and financial institution assigned ID | No | 

### Result
Type: Text

Original LEIID with a two-character check digit appended.
