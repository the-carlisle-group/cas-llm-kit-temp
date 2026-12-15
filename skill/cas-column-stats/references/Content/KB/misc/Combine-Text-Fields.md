# Combine Text Fields
There are various way to combine Text and non-text fields in CAS. The simples is using the *cat* and *combine* user functions.

## cat

`CITY cat STATE`

![](../../images/combine-text-expression-builder.png)

This will take the two text fields, in their current state, and create a new text field. CAS Text fields are *fixed width* and that means values will always be padded ot the widest cell of the column. CAS functions have no way to distinguishing between valid and extra blanks and extra blanks will be preserved unless the user explicitly removes them.

User function *deb* (delete extraneous blanks) is a great utility to remove any blanks that occur more than once between two words and any padding in the beginning and end of the text.

`deb CITY cat STATE`

![](../../images/combine-text-validation.png)

You should always attempt to use deb, dtb, etc.. as the last thing executed on the result of concatenation. Running these functions within the expression will likely result in padding being preserved. The padding was only temporarily removed within the context of the inner expression and not the result of the expression being concatenated.

Following will not work

`deb (deb CITY)  cat ', ' cat STATE`

![](../../images/combine-text-result-preview.png)

Padding of the inner data context is preserved and you'll need to use other functions to manage the extra blanks.

Also, just adding *deb* to the beginning will not work because *deb* only removes extraneous blanks, two or more, and the blank before the comma is valid in this context.

Getting the desired formatting for the above example will require using *rjust*

`deb (rjust CITY) cat ', ' cat STATE`

![](../../images/combine-text-formula-example.png)

##### Explanation

- All CAS expressions are evaluated form right to left. Anything in parenthesis takes precedence.

- ```rjust CITY``` is the first thing to get executed. This creates a temp text field where all the data is right justified. This eliminates any issues with padding on the right because the last character of the word is the last thing in the field.

```
HADDON HEIG
   SARASOTA
 CHARLESTON
HARRISONBUR
HARRISONBUR
   LINVILLE
TIMBERVILLE
HARRISONBUR
```

- ```', ' cat STATE``` 

The comma and space get prepended to the STATE field.

```
, PA
, FL
, SC
, VA
, VA
, VA
, VA
, VA
```

- The two results above now get concatenated together.

    `(rjust CITY) cat ', ' cat STATE`

```
HADDON HEIG, PA
   SARASOTA, FL
 CHARLESTON, SC
HARRISONBUR, VA
HARRISONBUR, VA
   LINVILLE, VA
TIMBERVILLE, VA
HARRISONBUR, VA
```

- Last *deb* will removed any extra front padding and multiple spaces within the result text.

`deb (rjust CITY) cat ', ' cat STATE`

```
HADDON HEIG, PA
SARASOTA, FL
CHARLESTON, SC
HARRISONBUR, VA
HARRISONBUR, VA
LINVILLE, VA
TIMBERVILLE, VA
HARRISONBUR, VA
```

**It is recommend to always do a makechar on text fields prior to cat**

Function *cat* will take almost any value and force it to text prior to concatenation. However, it does not have context on formatting.

For example:

`'Current Balance: ' cat CURBAL`

*cat* will make the result a decimal but given the nature of numbers, the trailing zeroes will be omitted. Function *makechar* with a left format argument needs to be used for the desired result.

`'Current Balance: ' cat 'CF16.2' makechar CURBAL`

![](../../images/combine-text-output-format.png)

and what if you want to remove all padding after Balance: but preserve the right justification of the numbers? You'll need to use a combination deb and rjust

`'Current Balance: ' cat rjust  deb 'CF16.2' makechar CURBAL `

![](../../images/combine-text-final-result.png)

## combine
Function combine was designed to make it easier to concatenate multiple fields and constant values together.

`deb (rjust CITY) cat ', ' cat STATE`

would be written as

`'KeepTrailingBlanks=false' combine CITY ', ' STATE`

![](../../images/combine-text-field-mapping.png)

The major advantage of combine is no need to *cat* every single value. You simply string a series of Text fields and constants to produce a result.

`'KeepTrailingBlanks=false,Delimiter=\, 'combine NAME CITY STATE ZIP`

![](../../images/combine-text-advanced-options.png)
