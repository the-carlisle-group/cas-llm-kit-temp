# Send
The Send method sends the email via Microsoft Outlook.

### Syntax
`Mail.Send emptyString `

### Argument
emptyString 

### Result
N/A

### Example

```
M ← Mail.New ''
M.Subject ← 'Hi there'
M.Body ← 'This is the body of the message.'
M.AddTo 'psmansour2000@yahoo.com'
M.AddTo 'paul@carlislegroup.com'
M.AddCC 'bob@carlislegroup.com'
M.AddAttachment 'C:\folder\file.txt'
M.Send ''
```
