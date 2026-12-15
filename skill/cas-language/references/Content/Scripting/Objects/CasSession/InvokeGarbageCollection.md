# InvokeGarbageCollection
Return available free memory, in bytes, in the virtual active CAS workspace.

When the method is called the following happens. Any un-referenced memory is discarded. This process, known as garbage collection, is required because whole cycles of refs can become un-referenced. Numeric arrays are demoted to their tightest form. All remaining used memory blocks are copied to the low-address end of the workspace, leaving a single free block at the high-address end. This process is known as compaction. Workspace above a small amount (1/16 of the configured maximum workspace size) of working memory is returned to the Operating System. On a Windows system, you can see the process size changing by using Task Manager.

### Syntax
`CasSession.InvokeGarbageCollection emptyString`

### Arguments
emptyString

### Result
Numeric

### Example

```
N ← CasSession.InvokeGarbageCollection ''
```
