# Scripting SystemInfo object

The SystemInfo object is used to return information about the current user and process.

#### Properties

- UserName               
- ComputerName           
- AvailablePhysicalMemory
- AvailableVirtualMemory 
- TotalPhysicalMemory    
- TotalVirtualMemory     
- OSVersion              
- ProcessMemory         

##### Example

```
un ← SystemInfo.UserName
un.Show''

mem ← SystemInfo.ProcessMemory
mem.Show''
```

#### Methods

- GetEnvironmentVariable
- GetEnvironmentVariables

##### GetEnvironmentVariable

Return CharString value for requested variable. Empty string if variable does not exist or is not available to the current user or process.

Method takes a single CharString argument.

###### Example

```
e ← SystemInfo.GetEnvironmentVariable'temp'
e.Show''
```

##### GetEnvironmentVariables

Returns RecordSet with all available variable. Empty string if not available to the current user or process. RecordSet will contain two fields: KEY and VALUE.

###### Example

```
rs ← SystemInfo.GetEnvironmentVariables ''
rs.Show''
```
