
# Changing default fonts
Default application fonts can be changed by updating the CAS config file.

#### Close all sessions of CAS

#### Open the cas preferences file in a text editor

Copy

`%appdata%\CarlisleGroup\CAS 7.0\casprefs.xml`

paste it into the Windows search bar and hit enter.

If the file opens in your Internet browser, you will need to manually open it in notepad or similar application.

![](../../images/open-cas-prefs-in-start-menu.png)

#### Find the *Fonts* section

The fonts section should look like the text below

```
    <Fonts>
      <Code>0 'Code' 'APL385 Unicode' 14 1 0 0 400 0 0</Code>
      <Data>0 'Data' 'Segoe UI' 16 0 0 0 400 0 1</Data>
      <Exp>0 'Script' 'Courier New' 13 1 0 0 400 0 0</Exp>
      <Script>0 'Script' 'Courier New' 13 1 0 0 400 0 0</Script>
      <System>1 'System' 'Segoe UI' 16 0 0 0 400 0 1</System>
      <dummy>1</dummy>
    </Fonts>
```

#### Change fonts by changing the font names for each category

Changing the *Code* font can be useful if your installation becomes corrupt and the default *APL385 Unicode* font is no longer accessible to CAS.

`<Code>0 'Code' 'Courier New' 14 1 0 0 400 0 0</Code>`

#### Save the file and start CAS as usual
