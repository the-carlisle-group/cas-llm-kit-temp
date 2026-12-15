
# ComputeFileChecksumSHA256
Compute a SHA256 checksum for a file and return the hash as a hex string.

- Returns a lowercase hex string.
- Useful for verifying file integrity after download or transfer.

### Syntax
`Shell.ComputeFileChecksumSHA256 filePath`

### Arguments
filePath - CharString

	>Full path to the file to hash.

### Result
CharString

	>Lowercase hexadecimal SHA256 checksum for the file.

### Example

```
⍝ Compute SHA256 checksum for a file
hash ← Shell.ComputeFileChecksumSHA256 'C:\Data\Report.pdf'
```
