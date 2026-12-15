# Increasing Memory Allocation
If you are processing large files, or receive a "WS Full" error, there is insufficient memory (MaxWS) allocated to the application and you will need to allocate more.

## Choosing an Allocation

CAS memory is limited by the RAM available to the operating system. It is a good idea to leave a portion available for other applications such as Excel and Windows itself. We recommend setting memory to 80% of your available RAM. Larger allocations will work, but operating system performance may suffer if the application performs an operation that requires the OS to use the swap file and paging.

For example: if your system has 12GB of RAM and you work on data sets that are in the 3-4GB range, it would be sufficient to allocate 6GB of RAM.

### How to check available system memory

 - Open *Settings*
 - Select *System*
 - Scroll down and click *About*
 - Under *Device Specifications* see *Installed RAM*

<img src="../../images/memory-available-check.png" alt="Checking installed RAM in Windows Settings" style="max-height: 380px; width: auto;" />

## Allocate Memory by Updating the Configuration File (Recommended)

The CAS 7 user configuration file can be modified with custom memory settings. This is the preferred way to change your allocation: the setting is persistent for all sessions, including starting the application by double-clicking on a file, and takes effect the next time CAS is started.

You can make these changes from CAS or by editing the file in a text editor.

### Open in CAS

Select the System -> Edit Configuration menu option.

<img src="../../images/open-edit-configuration.png" alt="Selecting Edit Configuration from the System menu" style="max-height: 380px; width: auto;" />

### Modify Settings
You will need to modify the MaxWS value in the Settings section. The value should be a size in gigabytes followed by "GB" and must be enclosed in double quotes. Full config file details can be found [here](#Content/KB/configuration/configuration-parameters).

```
{
  "Settings": {
    "Beta": 0,
    "HideActivation": 0,
    "LicenseDir": "",
    "MaxWS": "12GB",   <-- update this value
    "Open": "",
  }
}
```

### Open in Windows

Instead of opening the file from within CAS, you can also edit it directly. The configuration file can be found in your Windows user profile under

`%appdata%\CarlisleGroup\CAS 7.0\cas.config`

<img src="../../images/open-config-in-startmenu.png" alt="Locating the config file in the Windows Start menu" style="max-height: 380px; width: auto;" />

Save the file and exit the editor. The new allocation will take effect once CAS is restarted.

## Allocate Memory by Creating a New Shortcut

If you need a specific allocation for occasional use without changing the global default in the configuration file, you can instead create a CAS shortcut with its own memory allocation. CAS *must* be started with this shortcut to use its memory allocation.

Open CAS and click "Create CAS Shortcut" in the "System" menu.

<img src="../../images/memory-open-create-shortcut.png" alt="Opening Create CAS Shortcut from the System menu" style="max-height: 380px; width: auto;" />

Select, or enter, the desired memory allocation in the drop-down and click "Create Shortcut". The drop-down is not limited to the preset options - you can type a custom value directly into it.

<img src="../../images/memory-new-shortcut-dialpg-expanded.png" alt="Selecting a memory allocation in the Create CAS Shortcut dialog" style="max-height: 380px; width: auto;" />

Now open CAS with the new shortcut and open your file through the Home screen.

<img src="../../images/memory-open-home-screen.png" alt="Opening a file from the Home screen after starting CAS with the new shortcut" style="max-height: 380px; width: auto;" />

<br>

___

*Existing shortcuts or setting MaxWS on the command line will continue to work and take precedence over any configuration file settings.*

*These changes may not work in environments that virtualize the application and prevent updated settings from being passed to the process on startup.*
