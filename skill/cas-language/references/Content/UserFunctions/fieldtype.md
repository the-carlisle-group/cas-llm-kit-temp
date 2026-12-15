# fieldtype<span style="float:right;font-size:14pt;"> - Summary</span>

Determine field type; if field doesn't exist indicate what it is.

### Examples
```
fieldtype 'CURBAL'
fieldtype 'LOANID'
fieldtype 'ORIGDATE'
fieldtype 'JUNK'
'U' fieldtype 'JUNK'
```

### Syntax

```
[ResultIfNotField|_'N/A'] fieldtype 'FieldName'
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
ResultNotField | Text | Field, Constant | Result if field doesn&#39;t Exist | Yes | &#39;N/A&#39;

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
FieldName | Text | Field, Constant | Name of Field | No | 
Result | Text | Field, Constant | Field Name | No | 
NameField | Text | Field, Constant | Result | No | 

### Result
Type: Text
