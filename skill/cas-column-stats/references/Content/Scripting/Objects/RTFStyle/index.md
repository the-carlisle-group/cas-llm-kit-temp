
# RTFStyle

Represents a paragraph style.

The StyleName property specifies the name of the style. The FontName property specifies the name of the font. The FontSize specifies the size of the font in points.

The Alignment property specifies the text alignment, and may be Left, Right, Center, or Justify. The default is Left.

The Margins property specifies the left and right margins of the paragraph, and may be used to indent or set off an entire paragraph, like a block quote. The Margins property is set in inches.

The Before property specifies the number of points of white space before a paragraph is placed. The After property specifies the number of points of white space to place after a paragraph.

The Bold property specifies whether or not the font the font should be bold. The Italic property specifies whether or not the font should be italic.

The KeepIntact property specifies that the paragraph should not be broken over a page break. This may be interpreted as if this paragraph will not fit on the page, insert a page break and then add the paragraph.

The KeepWithNext property specifies that the paragraph and the following paragraph should appear on the same page.
