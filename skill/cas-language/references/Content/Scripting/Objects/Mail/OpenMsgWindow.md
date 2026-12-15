# OpenMsgWindow

Opens an Outlook message window. Can be modal and non-modal. The CAS Mail object does not update its properties if changes are made in the displayed mail item.

The method takes a Boolean argument. True will show a Modal Window and false will not.

### Example

```
M ← Mail.New ''
M.Subject ← 'Subject goes here'
M.Body ← 'Body goes here.'
M.OpenMsgWindow 1
```
