# mersmin<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Create a MERS System Mortgage Identification Number (MIN) as described in the MERS Procedures Manual - Release 11.0 - 5/23/05.

### Examples
```
'9494567-' mersmin '012456789'
'9494567' mersmin 12456789
```

### Syntax

```
'OriganizationId' mersmin LoanID
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
OriganizationId | Text | Constant | 7-digit MERS Organization Identification Number (include dashes if followed by -) | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LoanID | Text | Field, Constant | LoanID | No | 

### Result
Type: Text

18-digit Mortgage Identification Number including check digit
