# cat<span style="float:right;font-size:14pt;"> - Text</span>

Concatenate two character fields or strings together.

### Description

The cat function will preserve any trailing blanks that are padded to fixed width fields. You can use rjust and deb to get rid of extra blanks. See examples.

Apostrophes can be concatenated by escaping the character with an apostrophe.

### Examples
```
'CAT' cat 'FISH'
'ABC' cat STATE
STATE cat 'ABC'
'A' cat TEXT_FIELD
deb (rjust CITY) cat ', ' cat STATE
STATE cat '''s ' cat (makechar COUNT) cat  ' laws'
'A' cat ' ''B'' ' cat 'C'
```

### Syntax

```
LeftInput cat RightInput
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
LeftInput | Text | Constant, Field | Text data | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
RightInput | Text | Constant, Field | Text data | No | 

### Result
Type: Text

Concatenated string.

### See Also
 - <a target="_blank" href="https://v7x.carlislegroup.com/help/index.html#Content/UserFunctions/combine">The combine function can be used to concatenate multiple fields and strings.</a>
