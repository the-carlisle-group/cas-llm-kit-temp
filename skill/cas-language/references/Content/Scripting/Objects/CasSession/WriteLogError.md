# WriteLogError
Add an *Error* message to a CAS script log.

### Syntax
`CasSession.WriteLogError msg`

### Arguments
msg - CharString

### Results
N/A

### Example

```
CasSession.WriteLogInfo 'This is an info message.'
CasSession.WriteLogWarn 'This is a warning message.'
CasSession.WriteLogError 'This is an error message.'
CasSession.WriteLog 'CUSTOM_TYPE' 'This is a custom message'
```

Sample output

```
TIMESTAMP,TYPE,FILE,USER,COMPUTER,PROCESSNAME,PROCESSID,SCRIPTRUNTIMEID,BATCHSCRIPT,SCRIPTNAME,SCRIPTLINE,MESSAGE
2024-10-08T20:40:42Z,INFO,C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample.cas,user,laptop_name,dyalog,24880,10,,New Script,,START
2024-10-08T20:40:42Z,INFO,C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample.cas,user,laptop_name,dyalog,24880,10,,New Script,1,This is an info message.
2024-10-08T20:40:42Z,WARN,C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample.cas,user,laptop_name,dyalog,24880,10,,New Script,2,This is a warning message.
2024-10-08T20:40:42Z,ERROR,C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample.cas,user,laptop_name,dyalog,24880,10,,New Script,3,This is an error message.
2024-10-08T20:40:42Z,INFO,C:\Users\Public\Documents\CAS 7.0 Samples and Exercises\Samples\sample.cas,user,laptop_name,dyalog,24880,10,,New Script,,SUCCESS
```
