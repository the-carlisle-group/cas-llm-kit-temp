
# StringList

Represents a list of strings.

The StringList object manages a list of strings. You may create a list using quotes:


StringList.New will not separate delimited values into individual items when a CharString object is passed. To convert a delimited string `one,two,three` to a StringList of individual items, you either need to use CharString.ToStringList',' or StringList.New CharString.Value. See examples at the end.

### Example

```
L ← StringList.New 'One' 'Two' 'Three'
```

Or commas:

### Example

```
L ← StringList.New 'One,Two,Three'
```

Or spaces:

### Example

```
L ← StringList.New 'One Two Three'
```

### Example

Convert a delimited CharString to a StringList:

```
CS ← CharString.New 'one,two,three'
SL ← CS.ToStringList','
SL.Show''
```

Or alternatively:

```
CS ← CharString.New 'one,two,three'
SL ← StringList.New CS.Value
SL.Show''
```

### Example

This example demonstrates how to convert a delimited CharString to a StringList. The script analyzes a Calculation Set to find all fields referenced in default expressions, then compares them against all fields in the file to identify fields without default expressions.

```
rs ← CasSession.GetCurrentFile''
item ← rs.GetItem'First Calcs'
calcs ← CasItems.GetCalcSet item
DefaultCalcs ← calcs.Select 'EXP ss "default"'  ''
DefaultCalcs.AddField 'EXP1' '("""" remchar word EXP " " 2)'
DefaultCalcs.Show''
EXP1 ← DefaultCalcs.GetField 'EXP1'
EXP1 ← EXP1.ToStringList ''
EXP1 ← EXP1.ToString','
EXP1 ← StringList.New EXP1
EXP1 ← EXP1.Unique''
EXP1.Show'Fields from Default Expressions'
FN ← rs.GetFieldNames''
FN.Show'All Fields in this File'
SL ← FN.Without EXP1
SL.Show'Fields in this file without a match in Default Expressions'
```


Trailing blanks are automatically stripped from any items.

String and CharString objects are automatically converted to 1-item lists when necessary. Thus any method that requires a StringList as an argument, will also take a String.
