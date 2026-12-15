# okphone<span style="float:right;font-size:14pt;"> - Miscellaneous</span>

Test for valid phone numbers. The phone number field should be 12 characters wide in the form of: 570-963-2036. The delimiter (-) can be any character.

### Examples
```
okphone PHONENUMBER 
okphone '570-963-2036' 
okphone '777-963-2036' 
okphone '570-777-7777'
okphone '570-963-203K'
okphone '170-963-2036' 
okphone '570-163-2036'
```

### Syntax

```
okphone TextField
```

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField | Text | Field, Constant |  | No | 

### Result
Type: Boolean

1=Valid; 0=Not valid
