# UpdateFields
Updates all matching fields, with the same name and type, "in-place" from another RecordSet. Row comparison is based on the RecordSet.Key property.

### Syntax
`RecordSet.UpdateFields records [option]`

### Arguments
records - RecordSet

option - Numeric

> Set update behavior
>

> Option | Description
> --|--
> 0|(Default) Update all matching data items.
> 1|Update fields only if existing data is blank or zero.
> 2|Update existing fields if incoming data is not blank or zero.

### Result
N/A

### Examples

#### Update all fields
```
rs ← CasSession.GetCurrentFile ''
rs2 ← CasSession.GetFile 'c:\temp\somefile.cas'
rs.Key ← 'LOANID'
rs2.Key ← 'LOANID'
rs.UpdateFields rs2
```

#### Update subset of fields
```
rs ← CasSession.GetCurrentFile ''
rs.Key ← 'LOANID'
rs2 ← CasSession.GetFile 'C:\Users\Public\Documents\CAS-64 6.0 Samples and Exercises\Samples\sample2.cas'

fields ← rs2.GetFieldNames ''
fields ← fields.Without 'POOL,STATE'
rs3 ← rs2.Select '' fields
rs3.Key ← 'LOANID'
rs.UpdateFields rs3
```

#### Update subset of records.
```
rs ← CasSession.GetCurrentFile ''
rs.Key ← 'LOANID'
temp_rs ← rs.Select 'CBSACODE eq 0' ''
temp_rs.Key ← 'LOANID'
import_rs ← CasSession.GetFile 'C:\temp\importfile.cas'
import_rs.Key ← 'LOANID'
temp_rs.UpdateFields import_rs
rs.UpdateFields temp_rs
```
