# hash<span style="float:right;font-size:14pt;"> - Text</span>

Return a base64 hash representation of a text field.

### Description

This is a resource intensive operation that can take a while on large data sets.

MD5 will fail on systems with FIPS enabled.

### Examples
```
hash STATE
'SHA1' hash STATE
```

### Syntax

```
(HashType) hash TextField1
```

#### Left Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
HashType | Text | Constant | Hash algorithm type; MD5, SHA1, SHA256, and SHA512. | Yes | MD5

#### Right Arguments

Name | Data Type | Input Type | Description | Optional | Default
--|--|--|--|--|--
TextField1 | Text | Constant, Field | Text data field. | No | 

### Result
Type: Text
