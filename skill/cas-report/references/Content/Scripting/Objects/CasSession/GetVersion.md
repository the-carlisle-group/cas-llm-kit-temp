# GetVersion
Returns CAS version. Major, minor and build.

### Syntax
`CasSession.GetVersion emptyString`

### Arguments
emptyString

### Results
NumericList

>Index|Description
>--|--
>0|Major
>1|Minor
>2|Build

### Example

```
R ← CasSession.GetVersion ''
minor ← r.Item 1 
minor.Show ''
```
