# zipdistance<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Find ZIP codes (in this file) within a distance of this ZIP code.

### Examples
```
zipdistance ZIP 5 20
```

### Syntax

```
zipdistance ZipCode StartRadius EndRadius
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ZipCode | Text | Field | Zip field | No | 
StartRadius | Numeric | Constant | Start radius | No | 
EndRadius | Numeric | Constant | Finish radius | No | 

### Result
Type: Text

ZIP codes in the file strictly between the two distances in miles, nearest first, separated by commas. Blank if there are no matches.
