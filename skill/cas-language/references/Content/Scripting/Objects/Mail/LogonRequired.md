# LogonRequired

LogonRequired takes a Boolean object. The default is 0. This specifies if the outgoing SMTP server requires a logon to send mail. The Username and Password properties must be set if this property is set to 1.

### Example

```
mailObj.LogonRequired ← Boolean.New 1
```
