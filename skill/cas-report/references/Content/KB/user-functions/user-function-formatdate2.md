# User function formatdate2
Format dates by specification and return a text field. 

#### Standard Format Examples

Format | Description | Examples
--|--|--
'd' |Short date pattern | 20020615 -> 6/15/2009
'D' |Long date pattern |20020615 -> Monday, June 15, 2009
'f'|Full date/time pattern (short time)|20020615 -> Monday, June 15, 2009 
'F'|Full date/time pattern (long time)| 20020615 -> Monday, June 15, 2009 12:00:0 PM
'g'	|General date/time pattern (short time)|20020615 -> 6/15/2009 1:45 PM
'G'|General date/time pattern (long time)|20020615 -> 6/15/2009 1:45:30 PM
'M', 'm'|Month/day pattern|20020615 -> June 15 


#### Notes 
<sup>1</sup> Invalid dates return blank.

<sup>2</sup> Any backslash '\\' character must be escpaed by doubling the character. 

```
'm\\d\\y' formatdate2 DATE
```

<sup>3</sup> CAS does not support timestamp values.  Any format string that includes a timestamp will return 12:00:00.

```
'f' formatdate2 20210615
```

<sup>4</sup> The function uses the .NET date format specification.  Full details can be found [here](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-date-and-time-format-strings).

<sup>5</sup> Format are not culture sensitive.  Results are based on English standard output.  See more [here](https://docs.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo.invariantculture?view=netframework-4.7.1).
