
# Looping
CAS scripts can take advantage of looping, which can greatly reduce code copy & paste. The end result will be more dynamic and less error prone scripts. The loop will execute a block of code on each item of a collection.

The loop is constructed of two items. The start and end tags: ":For" and ":EndFor". Colons dictate the beginning of a control structure.

### Example
```
:For ITEM :In COLLECTION
  Do something...
:EndFor
```

The COLLECTION represents a list of items. Each iteration of the loop grabs the next item, which is represented by the ITEM variable.

---

The most common use of a collection is for a list of numbers. These usually represent indices of another collection that you want to reference each item in.

### Example
```
⍝ Generate index to use in the loop.
num←Numeric.New 3
loopIndex←num.GenerateIndices 0

⍝ Start loop and show current index of loop.
:For I :In loopIndex
  I.Show'Current I Index.'
:EndFor
```

---

Sometimes it's easier to set ITEM variable directly without using an indexer. This is possible when using StringList, Collections and NumericList objects. This example creates a StringList and for each iteration the ITEM variable gets assigned a CharString from within the StringList

### Example
```
⍝ Create a StringList collection
SL←StringList.New''
SL.Add CharString.New'Item 1'
SL.Add CharString.New'Item 2'
SL.Add CharString.New'Item 2'

⍝ Loop for each CharString in the StringList

:For TX :In SL
  TX.Show''
:EndFor
```

---

### Example
This example will add a new field and independently update each record.

```
⍝ Get the current CAS file.
CRS←CasSession.GetCurrentFile''

⍝ Set the RecordSet key field name
CRS.Key←'LOANID'

⍝ Select the first 10 records and only the specified fields.
CRS.SelectInPlace'first 10' 'LOANID,CURBAL,MTDATE,CITY,STATE'

⍝ Add a new blank text field
CRS.AddTextField'NEWLOANID' ''

⍝ Get the row count. Should be 10 because of the selection statement above.
RecCount←CRS.RowCount''

⍝ Create a zero indexed numeric array of indices.
RowIndex←RecCount.GenerateIndices 0

⍝⍝ For each item in the index collection..
⍝⍝ 1) Create a new CharString with a new Key value based on the current index.
⍝⍝ 2) Get the single Record form the RecordSet
⍝⍝ 3) Update the new field value with the newly created CharString
⍝⍝ 4) Convert the Record into a RecordSet. This must be done to be able to update the parent RecordSet
⍝⍝ 5) Set the new temporary RecordSet key. Required for RecordSet.UpdateFields

:For I :In RowIndex
    NewValue←CharString.New'NEW_ID_'
    NewValue.Add I.ToString''
    Rec←CRS.GetRecordByIndex I
    Rec.SetField'NEWLOANID'NewValue
    TRS←Rec.ToRecordSet''
    TRS.Key←'LOANID'
    CRS.UpdateFields TRS
:EndFor
```

##### Before
![](../../../images/sample_script_looping_each_record_before.png)

##### After
![](../../../images/sample_script_looping_each_record_after.png)
