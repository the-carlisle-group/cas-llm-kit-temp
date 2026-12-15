# VLookUp
Creates a new field from another field object whose values are indexed into the field named in the Key property. 

If the Key property is not specified, the first field will be used.

The explicit result will also be a Field, Numeric, or CharString object with the same number of items as the Domain object. Its name and Format will be the same as that in the original RecordSet unless RangeLookup 'Interpolate' is selected. In this case, the name will be the same but an appropriate Format will be selected.

### Syntax
`RecordSet.VLookup domain rangeKey [rangeLookup]`

### Arguments
domain - Field|Numeric|CharString

rangeKey - Field|Numeric|CharString

[rangeLookup] - CharString

>Valid options: Exact, Floor, Ceiling, Round, and Interpolate. Defaults to Exact.
>

> Value|Description
> --|--
> Exact|Look up the Range value if an exact match is found in the Domain Field; otherwise chose 0 if the Range Field is Numeric, or blank if the Range Field is Text.
> Floor|If an exact match cannot be found in the Domain field, lookup the Range using the next lower value in the Domain. If lookup value is below the lowest Domain value, result is 0 or blank as appropriate.
> Ceiling|If an exact match cannot be found in the Domain field, lookup the Range using the next higher value in the Domain. If lookup value is greater than the highest Domain value, result is 0 or blank as appropriate.
> Round|If an exact match cannot be found in the Domain field, lookup the nearest value in the Domain field. If the lookup value is exactly between two Domain values, it will be rounded up.
> Interpolate|If an exact match cannot be found in the Domain field, calculate the Range value using linear interpolation between the next lower and next higher values. If lookup value is lower than the lowest Domain value or higher than the highest Domain value, result is 0 or blank as appropriate.


#### Valid argument combinations

> Domain Field|Range Field|Range Lookup
> --|--|--
> Numeric|Numeric|Exact, Floor, Ceiling, Round or Interpolate
> Numeric|Text|Exact, Floor, Ceiling or Round
> Text|Numeric|Exact
> Text|Text|Exact

### Result
Field|Numeric|CharString

### Example

```
 RS ← RecordSet.New''
 RS.GetCurrentFile '' 
 LTV ← RS.Execute 'LTV' 
 TBL ← RecordSet.New''
 TBL.Open 'C:\CAS Files\VlookupTable.cas' 
 TBL.Key ← 'LTV' 
 F ← TBL.VLookUp LTV 'FICO' 'Floor' 
 RS.AddField F
 RS.Show'
```
