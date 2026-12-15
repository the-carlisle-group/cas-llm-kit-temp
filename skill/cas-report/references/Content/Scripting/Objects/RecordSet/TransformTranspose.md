# TransformTranspose
Creates a new RecordSet with the data transposed.

### Syntax
`RecordSet.TransformTranspose fieldList`

### Argument
fieldList - CharString

>Empty string to convert all fields or a comma separated list of fields to convert.

Convert this form:

LOANID|NAME|BALANCE|DATE
--|--|--|--
0001|PAUL|100,000|2003/01/01
0002|STEVE|110,000|2003/01/01
0003|BOB|125,000|2003/01/01

To this form:

FIELD|RECORD_1|RECORD_2|RECORD_3
--|--|--|--
LOANID|0001|0002|0003
NAME|PAUL|STEVE|BOB
BALANCE|100,000|110,000|125,000
DATE|2003/01/01|2003/01/01|2003/01/01

The RecordSet.Key property must be set.

### Result
RecordSet

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.Key ← 'LOANID'
RS2 ← RS.TransformTranspose ''
```

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.Key ← 'LOANID'
RS2 ← RS.TransformTranspose 'NAME,POOL,ADDRESS'
```

### Example

```
RS ← CasSession.GetCurrentFile ''
KF ← CharString.New 'LOANID'
RS.Key ← KF
SL ← StringList.New ''
SL.Add 'NAME'
SL.Add 'POOL'
SL.Add 'ADDRESS'
RS2 ← RS.TransformTranspose SL
```
