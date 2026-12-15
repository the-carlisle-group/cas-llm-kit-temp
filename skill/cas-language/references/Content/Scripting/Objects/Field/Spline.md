# Spline
Calculates a cubic spline. The RecordSet contains Spline interpolant values which correspond to each value in the NumericList.

Result contains values calculated from RecordSet values using cubic spline interpolation.

### Arguments
list - NumericList 

>Values for each column

inputField - Numeric

### Result
Field 

### Example

```
RS ← CasSession.GetCurrentFile '' 
IC ← RS.GetField 'DYIELD'
R ← RS.Select ' 'PR_D20,PR_D10,PRICE,PR_U10,PR_U20'
NL ← NumericList.New (-20)(-10) 0 10 20 50 100
S ← R.Spline NL IC
S.Name ← 'NEWPRICE'
S.Format ← 'F710.3' 
R.AddField IC
R.Show ''
```
