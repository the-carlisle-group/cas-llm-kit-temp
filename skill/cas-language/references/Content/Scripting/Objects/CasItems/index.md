
# CasItems
Provides access to CAS items from the current CAS file.

>**Note:** Obsolete user-defined function objects are automatically removed when accessing items through the CasItems object.

### Syntax
`CasItems.New sourcePath`

### Arguments
sourcePath - RecordSet | CharString | ''

> RecordSet instance of another file.
>
> External CAS file path.
>
> Empty string for current file.

### Example

```
C1 ← CasItems.New ''
C2 ← CasItems.New 'C:\PORTS\ITEM TEST\Sample2.CAS'
```
