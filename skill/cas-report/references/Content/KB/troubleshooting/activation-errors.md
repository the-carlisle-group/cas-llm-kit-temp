# Activation Errors

## License Data Not Available

The error will occur when one of two things happen.

1.  The license data was removed from your licensing directory, which is in your Windows user profile.
2.  Your Windows password was changed by an admin.

In both cases the application must be reactivated. Click the "Reset" button next to the code on the [Licensing Dashboard](https://www.carlislegroup.com/account/licensing) to activate using an existing code. A confirmation email will be sent once the Reset request is confirmed.

---

## Error after inputting the code and clicking Next
This happens when the application does not have write or delete access to the directory with the license data. Restarting the computer will usually free the lock placed on the file or directory.

If restarting does not work, you will need to set an alternate licensing data directory in the config file.

![](../../images/act-wizard-input-license-code.png)

![](../../images/act-wizard-input-code-next-error.png)

You can find the license directory by going to the Help->About screen and looking in the Directory Details.

![](../../images/help-about-license-dir.png)

*Available CAS 7.0.312+*

## License Data Not Available
`Message comes up when launching CAS and the Licensing Dashboard indicates the code is activated.`


|Error Cause|Solution|
|-----------|--------|
|CAS has not been activated|Login at www.carlislegroup.com to retrieve your license code and activate CAS|
|If a Windows account is changed or a profile reset by a system update, the license information may be deleted.|You can login to your www.carlislegroup.com and request a license code reset.  If the problem persists, you should contact your IT group.|
