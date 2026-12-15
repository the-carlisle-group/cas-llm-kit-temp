# CAS Runtime shortcuts and settings configuration without Windows registry

Starting with CAS 7.0, CAS is no longer using the Windows registry to define runtime parameters, such as MaxWS. Shortcuts and batch scripts need to set a UserConfigFile parameters pointing to a JSON file with the settings. The new JSON file contains all previously required registry keys and can accept custom user parameters that can be used for automation and scripting.

#### Default UserConfigFile Shortcut Parameter Definitions
```
UserConfigFile="%appdata%\CarlisleGroup\CAS 7.0\cas.config" 
```

Starting CAS by double-clicking on a .cas file will automatically use the default config file parameters. You can now set items like MaxWS to be globally recognized where before you would need a custom CAS shortcut for each change or admin rights to change the global Windows registry values.

#### Default Config

```
{
  "Settings": {
    "Beta": 0,
    "HideActivation": 0,
    "LicenseDir": "",
    "MaxWS": "8GB",
    "Open": "",
    "Script": "",
    "TemplatesFolder": "",
    }
}
```

#### Notes

Forward slashes should be used when settings paths.

`"LicenseDir": "c:/temp/licensing" `

Caution must be taken to use valid JSON syntax, or you may experience startup anomalies and other errors. Resetting the file will fix any issues.
