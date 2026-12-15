# SendSMTP

The SendSMTP method sends the email using SMTP directly. This method requires the setting of additional properties like Sender (properties that are automatically handled if using Outlook).

### Example

```
m ← Mail.New ''
m.Subject ← CharString.New 'This is a test email via POP3/SMTP'
m.Body ← CharString.New 'This is my test email body......'
m.ServerID ← CharString.New 'smtp.myserver.com'
m.Port ← Numeric.New 587
m.AddTo CharString.New 'support@carlislegroup.com'
m.ReplyTo ← CharString.New 'someotheremail@gmail.com'
m.Sender ← 'norbert@carlislegroup.com'
m.LogonRequired ← Boolean.New 1
m.Username ← CharString.New 'support@carlislegroup.com'
m.Password ← CharString.New 'password123'
m.AddAttachment CharString.New 'c:\temp\jplog.txt'
m.AddAttachment CharString.New 'c:\temp\out.csv'
m.SendSMTP ''
```
