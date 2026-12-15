# Field
Generate or modify RecordSet fields.

### Example

```
 rs←CasSession.GetCurrentFile ''
 field←rs.GetField 'STATE'
 field ← field.Unique ''
 field.Show ''
 ```
