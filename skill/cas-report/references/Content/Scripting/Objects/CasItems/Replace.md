# Replace
Replace all items in the destination with the items in this CasItems object. This replaces the entire item collection; it does not merge individual items or replace data records.

### Syntax
`CasItems.Replace destination`

### Argument
destination - RecordSet | 'CAS' | file path

>Destination: RecordSet instance, the literal 'CAS' to replace the items in the current CAS file, or the path to an existing CAS file to replace its items on disk.

### Result
N/A

### Examples

```
items ← CasItems.New ''
items.Replace targetRecordSet
items.Replace 'CAS'
items.Replace 'C:\PORTS\Sample2.CAS'
```
