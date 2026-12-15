# everyitem<span style="float:right;font-size:14pt;"> - Summary</span>

Return every item from a field

### Examples
```
everyitem STATE  
 everyitem STATE 
 20 everyitem ZIP 
```

### Syntax

```
[MaxCount] everyitem AnyField
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
MaxCount | Numeric | Constant | Maximum number of items to display | Yes | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
AnyField | Date, Text, Numeric, Boolean | Field, Constant | Field to list all items from | No | 

### Result
Type: Text

 &#39;Item1,Item2,...&#39;
