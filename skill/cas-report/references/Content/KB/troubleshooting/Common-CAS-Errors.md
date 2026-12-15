
# Common Errors

## Limit Error - Launching CAS

![Limit Error](../../images/OUTLOOK_XHuMDFAS9u.png)

### Error Message
```
LIMIT ERROR
LASTFILES\[40] MI.FCol←¯18 0\[⎕NEXISTS I⊃F]
∧

#.CAS.CAS3.LASTFILES\[40]
#.CAS.CAS3.RUN\[23]
#.CAS.CAS3.RTRUN\[10]

Exception
The path is not of a legal form.
```

### Solution

|Error Cause|Solution|
|------------|--------|
|This error is generated when a low level error is generated trying to list the previous opened files |Resetting the casprefs.xml file should fix the issue. Make sure all CAS processes are closed in Task Manager and run the following in command prompt:  del "%appdata%\\CarlisleGroup\\CAS 7.0\\casprefs.xml"|

## Domain Error - XL GetFormatCodes

### Error Message

```
Error Summary

  "Error": {
    "DMX": {
      "Category": "XML conversion",
      "DM": [
        "DOMAIN ERROR",
        "GetFormatCodes[7] m←{(⍵[;0]=1)⌿⍵}⎕XML x GetElement'numFmts'",
        "                                 ∧"
      ],
      "EM": "DOMAIN ERROR",
      "EN": 11,
      "ENX": 18,
      "InternalLocation": [
        "xml.c",
        1621
      ],
      "Message": "Tag mismatch at character 5190 (line 1, column 5190); none expected",
      "OSError": [
        0,
        0,
        ""
      ]
    }
}
```

### Solution

|Error Cause|Solution|
|------------|--------|
|This error is due to corrupted Excel file.|Open and Save the Excel file.|

## Domain Error - Opening CAS File

### Error Message
```
"DOMAIN ERROR",
Corruptcheck 5
openfile 19
openauto 19

Exception
The path is not of a legal form
```

### Solution

|Error Cause|Solution|
|------------|--------|
|This error is generated when attempting to open an existing CAS file saved in a later version of CAS|Open the file using the latest version of CAS available at www.carlislegroup.com|

## Domain Error - XL Start New Instance

### Error Message

```
        "DOMAIN ERROR",
        "StartNewInstance[2] 'XL'⎕WC'OLEClient' 'Excel.Application'('InstanceMode' 'New')",
        "                        ∧"
      ],
      "EM": "DOMAIN ERROR",
      "EN": 11,
      "ENX": 4,
       "InternalLocation": [
        "qwind1.c",
        8003
      ],
      "Message": "There is no class factory for the server",
```

### Solution

|Error Cause|Solution|
|------------|--------|
|This error is due to Excel rejecting a call from CAS.|Reboot PC.  If that doesn't work, run the Microsoft Excel Repair|
