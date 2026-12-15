# map<span style="float:right;font-size:14pt;"> - Text</span>

Map field values to new values using one of three syntax forms.

### Description

Map field values to new values using mapping rules

Three syntax forms available:

1. Single argument: 'from(,from)/to(;from(,from)/to)' - Original form using / and ; delimiters

2. Two arguments: 'from,from,...' 'to,to,...' - Separate from/to lists with comma delimiter

3. Three arguments: 'from|from|...' 'to|to|...' '|' - Custom delimiter (single character)

### Examples
```
OWNOCC map '1/P;2/S;3/S'
PROPTYPE map 'SF,SFD,SFA/A;C,CLR,CHR/B;PUD/C'
STATE map 'AL,AK,AZ' 'Alabama,Alaska,Arizona'
STATE map 'AL;AK;AZ' 'Alabama;Alaska;Arizona' ';'
CATEGORY map 'A|B|C' 'Premium|Standard|Basic' '|'
```

### Syntax

```
TextField map MapValue [ToValues [Delimiter]]
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Data | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
MapValue | Text | Constant | Mapping specification - single argument form: &#39;from/to;from/to&#39; OR two/three argument form: from list, to list, optional delimiter | No | 
ToValues | Text | Constant | To values list (when using two or three argument form) | Yes | 
Delimiter | Text | Constant | Delimiter character (single character, optional, defaults to comma). Only used when separate from and to lists are provided. | Yes | ,

### Result
Type: Text

Remapped field
