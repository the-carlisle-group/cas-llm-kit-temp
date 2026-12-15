# tokenmatch<span style="float:right;font-size:14pt;"> - Text</span>

Returns a comma-separated list of matching tokens from field 1 found in field 2.

### Examples
```
',' tokenmatch SEARCHTERMS SEARCHFIELD
tokenmatch 'seve,one,four' 'one,two,three,four' 
```

### Syntax

```
(Token) tokenmatch TextField1 TextField2
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Token | Text | Constant | Character that separates a field string into multiple parts. | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField1 | Text | Constant, Field | Text data field. | No | 
TextField2 | Text | Constant, Field | Text data field. | No | 

### Result
Type: Text
