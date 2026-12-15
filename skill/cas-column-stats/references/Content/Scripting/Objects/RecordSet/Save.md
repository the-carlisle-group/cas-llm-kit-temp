# Save

save the RecordSet back to the disk as a CAS file, using the RecordSet.FileName property value. The original file will be overwritten if it exists.

To save under a new name, use the SaveAs method.

**Save will not work if the script is executed via CAS batch shortcut. Files open through batch using the "open" and "script" parameters are open as Read-only.**

### Syntax
`RecordSet.Save emptyString`

### Argument
emptyString

### Result
N/A

### Example

```
R ← CasSession.GetFile 'C:\Ports\casfile.cas'
R.Save ''
```
