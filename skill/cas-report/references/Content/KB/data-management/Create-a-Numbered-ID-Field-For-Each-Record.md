# Create a Numbered ID Field For Each Record

You can use the CAS user function "number" to return a field with 1 to n for each record in the file.

## Example: Basic Numeric Field

To create numeric field with a number for each record use the expression:

```
number
```

## Example: Formatted Number Field

To create a formatted number field you can use the following expression:

```
zfill 'I6' makechar number
```

This will create a zero-filled formatted field with the record numbers.
