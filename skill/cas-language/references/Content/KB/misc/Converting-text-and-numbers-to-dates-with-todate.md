
# Converting Text and Numbers to Dates with todate

The `todate` function converts text or numeric columns to dates. It replaces the older `makedate` function and provides more control and better performance.

## Basic Usage

The simplest form uses one date format:

```
'MMDDYYYY' todate FIELD
```

The left argument is the date format string. The right argument is your text or numeric field.

## Multiple Formats

When a column contains dates in different formats, provide multiple format strings separated by commas. The function tries each format in order and returns the first valid date:

```
'MDY,YYYYMMDD,Excel' todate FIELD
```

**Performance Tip:** List the most common format first for best performance on large data sets.

## Fixed Formats

Fixed formats have fixed positions for year, month, and day. Use these whenever possible for best performance.

### Format Elements:
- `YYYY` or `YY` - Year (YYYY is required)
- `MM` or `MMM` - Month (optional, defaults to 1)
- `DD` - Day (optional, defaults to 1)

### Examples

```
'MMDDYYYY' todate '12311999,01012001'

┌──────────┐
↓1999/12/31│
│2001/01/01│
└Date──────┘

'YYYYMMDD' todate '19991231,20010101'

┌──────────┐
↓1999/12/31│
│2001/01/01│
└Date──────┘

'DD MMM YY' todate '31-Dec-99,01-Jan-00'

┌──────────┐
↓1999/12/31│
│2000/01/01│
└Date──────┘
```

**Note:** All characters other than Y, M, and D are just placeholders. Use whatever matches your data.

### Undelimited Formats

Undelimited formats work with both text and numeric fields and handle missing leading zeros:

```
'MMDDYY' todate '123199,13101,10101'

┌──────────┐
↓1999/12/31│
│2001/01/31│
│2001/01/01│
└Date──────┘
```

## Variable Formats

Use variable formats when the date elements can vary in length. Variable formats must have delimiters (non-alphanumeric characters) between date elements.

### Format Elements:
- `Y` - Year position
- `M` - Month position
- `D` - Day position

### Examples:

```
'DMY' todate '1-1-1999,31-12-00,28-02-2018'

┌──────────┐
↓1999/01/01│
│2000/12/31│
│2018/02/28│
└Date──────┘

'MDY' todate 'January 31 2012,July 4 2020'

┌──────────┐
↓2012/01/31│
│2020/07/04│
└Date──────┘
```

## Excel Serial Numbers

Use the `Excel` format to convert Microsoft Excel serial numbers (numbers representing dates):

```
'Excel' todate '35000,35001,37123,40000'

┌──────────┐
↓1995/10/28│
│1995/10/29│
│2001/08/20│
│2009/07/06│
└Date──────┘
```

This works with numeric fields containing Excel serial date values.

## Migrating from makedate

If you're currently using `makedate`, here's how to convert:

**Old makedate syntax:**
```
'MMDDYYYY' makedate FIELD
makedate FIELD  (automatic format detection)
'serial' makedate FIELD
```

**New todate syntax:**
```
'MMDDYYYY' todate FIELD
'MDY,DMY,YMD' todate FIELD  (try multiple formats)
'Excel' todate FIELD
```

**Key Differences:**
- `todate` requires you to specify formats (no automatic guessing)
- Use `'Excel'` instead of `'serial'` for Excel serial numbers
- `todate` supports multiple formats in one call
- Better performance, especially with large data sets

## Performance Guidelines

1. **Use fixed formats when possible** - They're fastest
2. **Use variable formats when needed** - When date elements vary in length
3. **Minimize the number of formats** - Only include formats actually in your data
4. **Order formats by frequency** - Most common format first
