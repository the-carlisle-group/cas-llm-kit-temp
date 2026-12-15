# Format
Create formatted date output.

### Syntax
`DateStamp.Format formatType`

### Arguments
formatType - Numeric

>Value|Description
>--|--
>1|3/4
>2|3/4/95
>3|3/95
>4|4-Mar
>5|4-Mar-95
>6|04-Mar-95
>7|Mar-95
>8|March-95
>9|March 4,1995
>10|03/04/1995
>11|03/04/95
>12|March_1995
>13|1995_March

### Result
CharString

### Example

```
MyBirthDay ← DateStamp.New 20011217
MyBirthDay.Format 9
MyBirthDay.Show ''
```
