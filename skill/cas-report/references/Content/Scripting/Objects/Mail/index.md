
# Mail

Sends an email message.

The Mail object lets you send email messages. You can use your local Outlook client or an SMTP server directly. The Send method is used to send via Outlook. When sending via Outlook, outgoing messages will be placed in the "Sent Items" folder. You also do not need to set any server or user properties. Note that Outlook may ask for permission for external programs to send mail.

The SendSMTP method is used to send directly via an SMTP server. The mail object supports SSL and login to outgoing mail servers.
