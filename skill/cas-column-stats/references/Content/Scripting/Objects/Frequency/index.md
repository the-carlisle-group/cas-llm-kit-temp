
# Frequency
Computes a frequency or distribution table.

The Frequency object allows you to produce a RecordSet object with summary records, much like a CAS frequency report. Because the result is a RecordSet, you can easily use it for further calculations, or save it as a CAS file.

### Example

```
RS←CasSession.GetCurrentFile ''
CS←RS.GetItem '\System Folders\Column Statistics\Sample'
F←Frequency.New ''
F.RecordSet←RS
F.ColStats←CS
F.Field←CharString.New 'STATE'
FRS←F.Execute ''
FRS.Show ''

⍝ Or with default COUNT ColStats starting with CAS 7.0.361
F←Frequency.New ''
F.RecordSet←CasSession.GetCurrentFile ''
F.Field←'STATE'
FRS←F.Execute ''
FRS.Show ''
 ```
