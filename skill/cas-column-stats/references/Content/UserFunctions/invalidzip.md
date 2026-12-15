# invalidzip<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Check if ZIP code and state are inconsistent. Returns 1 if invalid.

### Description

The invalidzip function checks if a ZIP code is invalid for a given state. It returns 1 when the ZIP code does not match the state and 0 when it is valid. This function replaces the need to use 'not validzip'.

This function validates 5-character ZIP codes against 2-character standard postal state abbreviations. ZIP code and state data is updated periodically with each CAS release.

Data sourced from zip-codes.com, current as of 12/01/2026 for CAS 7.0.508.

### Examples
```
invalidzip '18704' 'PA'
invalidzip '90210' 'PA'
invalidzip ZIP STATE
```

### Syntax

```
invalidzip ZipCode State
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ZipCode | Text | Field, Constant | 5-character ZIP code to validate | No | 
State | Text | Field, Constant | 2-character standard postal state abbreviation | No | 

### Result
Type: Boolean

1 = ZIP code does not match state; 0 = ZIP code matches state
