
# RTFBox

Places a box with text on an RTF document.

The RTFText property specifies the content of the box.

The Size property specifies the size of the box in inches. The default is 0,0 which specifies that the box should size itself to fit the content.

The Vposn property specifies the vertical position of the box and the Hposn property specifies the horizontal position of the box. Each of these properties is three items. The first item specifies the page object for alignment or absolute positioning and may be 'Column' 'Margin' 'Page' or 'Para'. The second item specifies whether the box should be aligned ('Aligned') with the object or offset ('OffSet') in inches. The third item specifies the alignment edge or location and may be 'Top' 'Left' 'Bottom' 'Right' 'Center' 'Inline' or a value in inches. For example, to place the box inline, against the left side of the column,

Hposn ← 'Column' 'Aligned' 'Left'
Vposn ← 'Para' 'Aligned' 'Inline'
To place a box in the upper left corner, ⍴ inch from the page edges:

Hposn ← 'Page' 'Offset' 0.5
Vposn ← 'Page' 'Offset' 0.5
And to center a box in the middle of the margins:


Hposn ← 'Margin' 'Aligned' 'Center'
Vposn ← 'Margin' 'Aligned' 'Center'
The Pen property specifies the width of the line in pixels. It defaults to 1 pixel. The Shade property specifies the background shading of the box, and defaults to 0, for no shading. The Colour property specifies the color of the box.

The Separation property specifies the horizontal and vertical distance in pixels of the box from surrounding text.

The Pad property specifies the spacing in pixels between the box content and border.

The Wrap property specifies whether or not text should wrap around the box. It defaults to zero. The Overlay property specifies whether or not to lay content over text. It defaults to 0. The Absnooverlp property specifies whether or not to never overlap another box. It defaults to zero.

The Abslock property specifies whether or not the box should be locked in position even when edition the document in MS Word.
