# SetDeferredDelivery
Set future date and time to send message in Outlook.

*Outlook must be running for the message to send.*

### Syntax
`Mail.SetDeferredDelivery date time`

### Arguments
date - DateStamps

time - TimeStamp

### Result
N/A

### Example

```
m ← Mail.New '' 
m.AddTo 'me@myaddress.com' 
m.Subject ← 'Test Subject' 
m.Body ← 'Test Body' 
 
d ← DateStamp.New 20231204 
t ← TimeStamp.New 090131 
 
m.SetDeferredDelivery  d t 
m.Send '' 
```
