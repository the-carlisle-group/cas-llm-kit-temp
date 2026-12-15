# yesno<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Convert a boolean field of 1s and 0s to 'Y's and 'N's.

### Examples
```
yesno MATCH  
 yesno ORIGBAL>202300 
```

### Syntax

```
yesno BoolField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
BoolField | Boolean | Field, Constant | Field containing 1s and 0s | Yes | 

### Result
Type: Text

&#39;Y&#39; or &#39;N&#39;
