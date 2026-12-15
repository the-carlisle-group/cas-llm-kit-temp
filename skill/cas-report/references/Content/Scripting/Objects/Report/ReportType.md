# ReportType

Returns the type of CAS report that was executed (Table Report, Frequency, MLP, etc.). This property will be a CharString object if the Report was generated using the RunCASReport method. The value will be a literal string if RunReport was used.

You can convert the literal to a CharString by doing the following:

### Example

```
REP ← RS.RunReport item
CS ← CharString.New REP.ReportType
CS.Show ''
```
