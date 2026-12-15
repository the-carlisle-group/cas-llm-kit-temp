# TransformVertical
Create a new RecordSet with the data converted into vertical format.

Convert this form:

LOANID|NAME|BALANCE|DATE
--|--|--|--
0001|PAUL|100,000|2003/01/01
0002|STEVE|110,000|2003/01/01
0003|BOB|125,000|2003/01/01

To this form:

LOANID|FIELD|VALUE
--|--|--
0001|NAME|PAUL
0001|BALANCE|100,000
0001|DATE|2003/01/01
0002|NAME|STEVE
0002|BALANCE|100,000
0002|DATE|2003/01/01
0003|NAME|BOB
0003|BALANCE|125,000

The **RecordSet.Key** property must be set to the name of a **Text** Field.

### Syntax
`RecordSet.TransformVertical fieldList`

### Argument
fieldList - CharString

>Empty string to convert all fields or a comma separated list of fields to convert.

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.Key ← 'LOANID'
RS2 ← RS.TransformVertical ''
```

### Example

```
RS ← CasSession.GetCurrentFile ''
RS.Key ← 'LOANID'
RS2 ← RS.TransformVertical 'NAME,POOL,ADDRESS'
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
RS2 ← RS.TransformVertical SL
```
