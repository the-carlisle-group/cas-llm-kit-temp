
# Pause
Stop processing for a defined number of seconds. Useful when the script needs to wait for an external process to finish.

### Syntax
`CasSession.Pause seconds`

### Argument
seconds - Numeric

> Time in seconds.

### Result
N/A

### Example

```
TM ← Numeric.New 3
CasSession.Pause TM
```
