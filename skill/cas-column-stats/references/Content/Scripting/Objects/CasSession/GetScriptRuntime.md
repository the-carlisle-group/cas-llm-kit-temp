# GetScriptRuntime
Return execution time of this script. The result contains days, hours, minutes and seconds.

*Executing subscripts will reset the timer.*

### Syntax
`CasSession.GetScriptRuntime emptyString`

### Arguments
emptyString

### Result
NumericList

>Index|Description
>--|--
>0|Days
>1|Hours
>2|Minutes
>3|Seconds

### Example

```
TM ← Numeric.New 3
CasSession.Pause TM
RT ← CasSession.GetScriptRuntime ''
RT.Show ''
```

### Example

```
TM ← Numeric.New 3
CasSession.Pause TM
RT ← CasSession.GetScriptRuntime ''
CS ← CharString.New ''
CS.Add 'Days: '
CS.Add (RT.Item 0).ToString ''
CS.Add ', Hours: '
CS.Add (RT.Item 1).ToString ''
CS.Add ', Minutes: '
CS.Add (RT.Item 2).ToString ''
CS.Add ', Seconds: '
CS.Add (RT.Item 3).ToString ''
CS.Show ''
```
