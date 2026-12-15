# codemap<span style="float:right;font-size:14pt;"> - Text</span>

Convert values to descriptions based on Field Code Descriptions in the 'Field Codes' table. Note that you must use quotes around the Field Code Key. This function will NOT map values if "Code Descriptions" are disabled under File Options

### Examples
```
codemap 'PROPTYPE' PROPTYPE
```

### Syntax

```
codemap FieldName Field
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
KeyField | Text | Constant | Name of field (in quotes) to map from Field Codes table | No | 
Field | Text | Field | Field containing codes to convert to descriptions | No | 

### Result
Type: Text

Text field with descriptions from table.
