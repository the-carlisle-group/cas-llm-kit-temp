# makezip<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Convert a text or numeric field to a well-formatted 5 character ZIP code, adding leading zeros where necessary.

### Examples
```
makezip 5501
makezip ZIPCODE
```

### Syntax

```
makezip ZipField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ZipField | Text, Numeric | Field, Constant | Unformatted zip field. | Yes | 

### Result
Type: Text

ZipField
