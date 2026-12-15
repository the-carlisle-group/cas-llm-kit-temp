# ToNumericList
Returns an equivalent NumericList.

### Syntax
`StringList.ToString emptyString`

### Argument
default - Numeric|CharString

> Value for all items that cannot convert to a number
>
> CharString or literal of '' mandates that all items must convert to a valid string.

### Result
NumericList

### Example

```
SL ← StringList.New '1' '2' '3' '4'
NL ← SL.ToNumericList ''

SL ← StringList.New '1' '2' 'bad data' '3' '4'
NL ← SL.ToNumericList Numeric.New (-999)
```
