# Execute

Perform a 1010data.com query. The result will be a RecordSet object containing all rows and fields in the query. All data in the RecordSet will be text.

### Example

```
UN ← CharString.New 'ttUN123'
PW ← CharString.New 'secretPW'
TN ← CharString.New 'pub.demo.baseball.teams'
Q ← CharString.New ''
TT ← TenTenDataQuery.New ''
TT.UserName ← UN
TT.Password ← PW
TT.TableName ← TN
TT.Query ← Q
RS ← TT.Execute ''
```
