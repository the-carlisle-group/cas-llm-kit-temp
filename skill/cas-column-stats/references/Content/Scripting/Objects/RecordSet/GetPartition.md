# GetPartition

Returns a RecordSet with parition details. Object contains three fields: ONOFF, EXP and DESC.

Partition names are case sensitive.

### Example

```
cs ← CasSession.GetCurrentFile ''
p ← cs.GetPartition 'State'
p.Show ''
```
