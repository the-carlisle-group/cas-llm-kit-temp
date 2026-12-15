# ErrorOnUserInputBatch
Set whether to throw an error or use the default New Fields Action specified in the Import (Classic) settings.

Default is true, which is the existing behavior.

*Compatible with Import (Classic) only.*

*Import Data will omit new fields.*

### Syntax
`Import.ErrorOnUserInputBatch ← signalError`

### Arguments
signalError - Boolean

>Value|Description
>--|--
>0|False
>1|True

### Example

```
I ← Import.New ''
I.ErrorOnUserInputBatch ← Boolean.New 0
```
