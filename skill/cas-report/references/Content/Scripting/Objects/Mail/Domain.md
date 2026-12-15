# Domain
The optional CharString property sets a logon domain when using SendSMTP. Default is '' and nothing is set.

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
m.EnableSSL ← Boolean.New 1
m.Domain ← CharString.New 'outlook.com'
m.SendSMTP ''
```
