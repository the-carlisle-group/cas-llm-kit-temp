# SendReport
Send a Report object HTML via Microsoft Outlook.

### Example

```
CS ← CasSession.GetCurrentFile ''
OB ← CS.GetItem '\folder\report'
R ← CS.RunReport OB
M ← Mail.New ''
M.Subject ← 'Hi there'
M.Body ← 'This is the body of the message.'
M.AddTo 'psmansour2000@yahoo.com'
M.AddTo 'paul@carlislegroup.com'
M.AddCC 'bob@carlislegroup.com'
M.AddAttachment 'C:\folder\file.txt'
M.SendReport R
```
