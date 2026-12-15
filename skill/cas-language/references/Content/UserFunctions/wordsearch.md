# wordsearch<span style="float:right;font-size:14pt;"> - Text</span>

Search for occurrences of any of the words in any of the items of the right argument. Case is ignored.

### Examples
```
NAME wordsearch 'Adam Smith,Gram Parsons' 
```

### Syntax

```
TextField wordsearch SearchString
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant | Search field | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SearchString | Text | Field, Constant | Search words delimited by commas | No | 

### Result
Type: Boolean

1 = String found; 0 = String not found
