# SortColumns

This method re-orders the columns or fields of a RecordSet.

To put the columns in a specific order, specify the proper order:

### Syntax
`RecordSet.SortColumns sortBy`



### Example

```
R.SortColumns 'NAME,ADDRESS,CITY,STATE,ZIP'
```

Field names not specified are sorted alphabetically.

To sort the columns of a RecordSet alphabetically:

### Example

```
R.SortColumns ''
```

This method returns a shy result of 0 upon completion.
