# phrasesearch<span style="float:right;font-size:14pt;"> - Text</span>

Search for an occurrence of any of the phrases in the right argument. Case will be ignored.

### Examples
```
NAME phrasesearch 'Adam A,Gram Parsons'
```

### Syntax

```
TextField phrasesearch SearchText
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Search field | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SearchText | Text | Field, Constant | String to search for or comma separated list of strings. | No | 

### Result
Type: Boolean

1 = String found; 0 = String not found
