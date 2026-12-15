# DataType
Read-only property that specifies the data type of a field. 

Valid result are:

- Date
- Text
- Numeric 

*The result of DataType is a literal value and should be assigned to a CharString object.*

*Assigning an invalid value can corrupt the object and subsequent RecordSets when a wrong type is used for stored data. Assigning 'Numeric' to a 'Text' field does not change the stored values.*

### Syntax
`Field.DataType`

### Argument
N/A

### Result
Literal String

### Example

```
F ← Loans.GetField 'BALANCE'
CS ← CharString.New F.DataType
```
