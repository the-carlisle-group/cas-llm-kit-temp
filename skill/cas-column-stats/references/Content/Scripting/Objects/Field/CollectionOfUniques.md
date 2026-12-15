# CollectionOfUniques
This method returns a Collection containing the unique values of the Field.

Result will be a collection of

- CharString
- Numeric
- DateTime

objects depending on the data type of the Field.

### Syntax
`Field.CollectionOfUniques emptyString`

### Argument
emptyString

### Result
Collection

### Example

```
 rs ← CasSession.GetCurrentFile ''
 field ← rs.GetField 'STATE'
 coll ← field.CollectionOfUniques ''
 coll.Show ''
```
