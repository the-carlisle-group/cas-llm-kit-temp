# AddAttachment

Add attachments to an outgoing email.

### Example

```
att1 ← CharString.New 'c:\temp\file1.csv'
att2 ← CharString.New 'c:\temp\fil2.xlsx'
mailObj.AddAttachment att1
mailObj.AddAttachment att2
```
