# ss<span style="float:right;font-size:14pt;"> - Text</span>

Search for partial text matches within a field. Case-insensitive.

### Description

Case-insensitive substring search that finds matches anywhere within text fields. Use commas to search for multiple strings ('DR,DOC,MD') and returns true if ANY string is found. For exact matching instead of substring matching, use 'in' or 'eq'.

### Examples
```
NAME ss 'PAUL'
LASTNAME ss 'DR,DOC,MD'
ADDRESS ss 'ROAD,STREET,AVE'
NAME ss 'paul'
```

### Syntax

```
CharField ss SearchPhrase
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
CharField | Text | Field, Constant | Text field to search within | No | 

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
SearchPhrase | Text | Field, Constant | One or more search strings (separated by commas). Matches if ANY string is found. | No | 

### Result
Type: Boolean

1=Search string found anywhere in field (case-insensitive partial match), 0=not found.
