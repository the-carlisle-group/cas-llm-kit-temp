# largest<span style="float:right;font-size:14pt;"> - Relational</span>

Find the largest records in each category

### Examples
```
largest 10 CURBAL
largest 5 CURBAL (STATE in 'VA')
largest 3 CURBAL STATE
largest 3 CURBAL STATE (PROPTYPE in 'SF')
```

### Syntax

```
largest Count NumField (Category) (SelectionStatement)
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
Count | Numeric | Constant | Number of records to select | No | 
NumField | Numeric | Field | Numeric field to find largest values of | No | 
Category | Text | Field | Grouping field (find largest within each category) | Yes | 
SelectionStatement | Boolean | Field | Selection statement to filter records | Yes | 1

### Result
Type: Boolean

 1=selected, 0=not selected
