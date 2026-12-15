# ErrorOnUserInput
Force a trappable error instead of presenting a query. The default is false, which preserves the current behavior. Set it to 1 to force the error.

*Compatible with Import (Classic) only.*

*Import Data will omit new fields.*

### Syntax
`Import.ErrorOnUserInput ← signalError`

### Arguments
signalError - Boolean

>Value|Description
>--|--
>0|False
>1|True

### Example

```
I ← Import.New ''
I.ErrorOnUserInput ← Boolean.New 1
```
