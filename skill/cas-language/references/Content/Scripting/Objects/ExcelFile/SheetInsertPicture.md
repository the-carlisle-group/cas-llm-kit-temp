# SheetInsertPicture

Insert a picture into a sheet. The method takes two arguments. First is a CharString containing the image path. The second is also a CharString with the Cell that will be used as the top left position of the image.

### Syntax
ExcelFile.SheetInsertPicture path cell

### Arguments
path - CharString

cell - CharString

### Result
N/A

### Example
```
XL ← ExcelFile.New ''
XL.SheetInsertPicture 'c:\mypic.jpg' 'B2'
```
