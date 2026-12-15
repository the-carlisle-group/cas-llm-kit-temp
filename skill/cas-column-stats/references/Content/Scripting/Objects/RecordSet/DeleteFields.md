# DeleteFields
Deletes one or more fields.

*StringList argument compatible with CAS 7.0.312+*

### Syntax
`RecordSet.DeleteFields fieldList`

### Argument
fieldList - CharString|StringList

> CharString is a comma separated list of fields.
>
> StringList with a list of fields to delete

### Result
N/A

### Example

```
R ← CasSession.GetCurrentFile ''
R.DeleteFields 'RATE'
R.DeleteFields 'RATE,CURBAL,NAME,ADDRESS'

list←StringList.New 'RATE,JUNK,CURBAL'
R.DeleteFields list
```
