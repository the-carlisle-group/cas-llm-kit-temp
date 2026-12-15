# GetInputValue
Get input object value as Numeric, CharString or Boolean object. Method takes a CharString right argument with the name of the object.

Notes

- For DatePicker objects, `GetInputValue` returns a Numeric object.
- Dates are stored as `yyyymmdd` integers.
- If date operations are required, create a DateStamp object from the Numeric value.

### Syntax
`WizGetInputs.GetInputValue inputName`

### Argument
inputName - CharString

>Name of the input object.

### Result
Numeric|CharString|Boolean

### Example

```
WI.GetInputValue 'NAME'
```
