# SortDown

Sorts a RecordSet by particular field in descending order. For example, to sort by current balance:

### Syntax
`RecordSet.SortDown name`

### Argument
name - CharString

### Example

```
R.SortDown 'CURBAL'
```

To sort on multiple columns, use SortUp and SortDown repeatedly. For example, to sort by state and within state by descending loan balance:

### Example

```
R.SortDown 'CURBAL'
R.SortUp 'STATE'
```

Note that the RecordSet is sorted by balance first, and then by state.

In addition, specific rows may be fixed in place and sorting prevented by providing the indices (in origin 1). Negative indices may be used to reference items from the bottom of the RecordSet. For example to sort a record set by balance but excluding the last row:

### Example

```
RecordSet.SortDown 'CURBAL' (-1)
```

Or to sort excluding the first 3 rows:

### Example

```
RecordSet.SortDown 'CURBAL' (1 2 3)
```

This method returns a shy result of 0 upon completion. It does not need to be assigned.
