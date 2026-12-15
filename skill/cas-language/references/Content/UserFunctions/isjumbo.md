# isjumbo<span style="float:right;font-size:14pt;"> - Financial</span>

Determine whether a mortgage conforms to the 2026 or 2027 limits according to Fannie Mae and Freddie Mac guidelines.

### Description

Data for Mariana Islands cannot be determined using zip codes. These figures are not included in this function.

### Examples
```
isjumbo BALANCE ZIPCODE UNITS
ORIGDATE isjumbo BALANCE ZIPCODE UNITS
not (ORIGDATE isjumbo ORIGBAL ZIP UNITS) in 'YES'
'YES' eq isjumbo ORIGBAL ZIP UNITS
```

### Syntax

```
(OrigDate) isjumbo Balance ZipCode Units
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
OrigDate | Date | Field, Constant | Date, Default is today. | Yes | today

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Balance | Numeric | Field, Constant | Balance of Loan | No | 
ZipCode | Text | Field, Constant | With a valid U.S. ZIP code; Text Field | No | 
Units | Numeric | Field, Constant | Number of Units | No | 

### Result
Type: Text

&#39;YES&#39; = Jumbo; &#39;NO&#39; = Conforming; &#39;ERROR: &lt;Error Message&gt;&#39; One or more invalid inputs.
