# Configuration Parameters
Configuration parameter are set to change certain application behavior or to assist with automaton of tasks. They need to be set prior to application startup.

Parameters can be defined in the shortcut, configuration file and command like batch scripts.

*Parameters must be preceded by -apl when setting for the new cas.exe process.*

`cas.exe"  -apl UserConfigFile="%AppData%\CarlisleGroup\CAS 7.0\cas.config"`

Parameter|Description
--|--
UserConfigFile|Required path to application JSON configuration file.
maxws|Define the maximum contiguous memory allocation CAS can reserve on the system. Default is maxws=8GB
open|Path to a CAS file to automatically open after the application is loaded. When open is specified, no interface will be shown. The open parameter should be used along with the script parameter to automatically execute a CAS script. I.e... open="c:\temp\casfile.cas"
script|Unique name of a CAS script to execute upon loading of the application. Care should be taken that no other scripts by the same name exist in the file. This parameter is case sensitive. I.e.... script="somescript"
hideactivation|Used to suppress the activation wizard in scripted environments. It's up to the user to reauthorize before the application expires. CAS will write expiration notification to the Windows Error Log.
debug|All internal debug messages will be written to an external log file when set to 1. CAS will prompt the user with the debug file location when it's done loading.
debugoutput|Defaults to FILE. It is reserved to allow for different debug log outputs in future releases. It should not be overwritten.
debugdest|If debug=1 and debugoutput=FILE, the debugdest parameter can be used to specify path and file name of the generated log file. I.e.... debugdest="c:\temp\caslog.txt" 
beta|Special and test features may be implemented during the CAS release cycle. These tend to be version specific. The flag should only be used when instructed by Carlisle support team. I.e.. beta=1. Beta features can be enabled in the session using the System->Repair menu.
tempdir|CAS will automatically create the folder when the default temporary directory is used. When tempdir is set, CAS expects the folder to exist. If your environment deletes the directory specified by tempdir, you can set forcecreatetempdir=1 to force CAS to create the folder. Note* Only the last folder in the path will be created. CAS must be started with enough disk permissions to be able to create folders.
userdir|CAS uses the appdata/roaming/{app install folder}/{app version} folder to store user settings. Setting usedir changes the settings destination. Note* User settings will be lost if the folder is not preserved between sessions.
FHADataFolder|Override default FHA data directory. Used for isfha user function.
JumboDataFolder|Override default Conforming/NonConforming data directory. Used for isjumbo user function.
ZipCodeDataFolder|Override default ZipCode data directory. Used for ziplookup, isjumbo, isfha and zipdistace user functions.∆
