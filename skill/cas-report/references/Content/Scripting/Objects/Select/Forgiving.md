# Forgiving

If the Forgiving property is set to a Boolean 0 (the default), an error is signaled if any fields in the Fields property are not found. If the Forgiving property is set to 1, then all existing fields are returned in the RecordSet.

### Example

```
S ← Select.New ''
S.Forgiving ← Boolean.New 1
```
