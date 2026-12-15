# InsertPicture
Insert an image object into the sheet.

### Syntax
`ExcelFile.InsertPicture path location [offsetLeft] [offsetTop] [width] [height]`

### Arguments
path - CharString

> Fully qualified path

location - CharString

> Cell range where to put top left of the image.

[offsetLeft] - Numeric

> Offset from the left border of cell in points. Defaults to zero. The offsetLeft and offsetTop arguments are required in pairs.

[offsetTop] - Numeric

> Offset from the left border of cell in points. Defaults to zero. The offsetLeft and offsetTop arguments are required in pairs.

[width] - Numeric

> Image width in points. Defaults to original image width. The width and height arguments are required in pairs.

[height] - Numeric

> Image height in points. Defaults to original image width. The width and height arguments are required in pairs.

### Example

```
⍝ Run Report
cf ← CasSession.GetCurrentFile '' 
dl ← cf.GetItem '\CAS Items\Data List\Data List Report' 
xl ← cf.RunCASReport dl 'ExcelFile' 0 
 
⍝ Add image 
xl.InsertRows 1 3  ⍝ need more room for image! 
imgPath ← CharString.New 'c:\Temp\carlisle.png' 
xl.InsertPicture imgPath 'A1' 10 10 

xl.Show '' 
```
