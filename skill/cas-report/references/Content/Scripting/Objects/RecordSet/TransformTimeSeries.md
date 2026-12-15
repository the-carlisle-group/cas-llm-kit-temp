# TransformTimeSeries
Create a new RecordSet with data transposed from time-series.

Convert from:

LOANID|NAME|RATE|UPB|DATE
--|--|--|--|--
0001|PAUL|6.5|100,000|2003/01/01
0001|PAUL|6.4|99,000|2003/02/01
0001|PAUL|6.3|98,000|2003/03/01
0002|STEVE|8.0|200,000|2003/01/01
0002|STEVE|7.9|199,000|2003/02/01
0003|BOB|6.0|125,000|2003/01/01

To this form:

LOANID|NAME|RATE_2003_01|RATE_2003_02|RATE_2003_03|UPB_2003_01|UPB_2003_02|UPB_2003_03
--|--|--|--|--|--|--|--
0001|PAUL|6.5|6.4|6.3|100,000|99,000|98,000
0002|STEVE|8.0|7.9|0|200,000|199,000|0
0003|BOB|6.0|0|0|125,000|0|0

RecordSet.Key property must be set to the key field name.

### Syntax
`RecordSet.TransformTimeSeries fieldBreak convertFields`

### Arguments 
fieldBreak - CharString

>Name of break field

convertFields - StringList

>List of fields to convert. If an empty StringList object is used, all fields will be converted.

### Result
RecordSet

### Example

```
RS ← CasSession.GetCurrentFile ''
KF ← CharString.New 'LOANID'
RS.Key ← KF
BF ← CharString.New 'PMTDATE'
SL ← StringList.New ''
SL.Add 'RATE'
SL.Add 'UPB'
RS2 ← RS.TransformTimeSeries BF SL
```
