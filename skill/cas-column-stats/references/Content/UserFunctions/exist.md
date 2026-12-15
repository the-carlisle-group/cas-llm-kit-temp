# exist<span style="float:right;font-size:14pt;"> - Summary</span>

Determine if a value exists within the whole field. 1 will be returned if any value in a comma separated list is found.

### Examples
```
 exist DEFCODE 'A1'
 'Y/ ' exist EXCEPCODE 'D101,D102,D103'
'Yes/No' exist CODE 'C2'
```

### Syntax

```
[ResultDesc] exist TextField SearchValues
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultDesc | Text | Constant | Result if right argument is found. &#39;YesResult/NoResult&#39; | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field | Data | No | 
SearchValues | Text | Constant | Comma separated list of search values. | No | 

### Result
Type: Boolean

 1=found, 0=not found (if left argument omitted)
